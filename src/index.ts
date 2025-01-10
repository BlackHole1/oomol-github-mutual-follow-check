import * as https from "node:https";

const GQL = `
query ($USER_NAME: String!, $AFTER: String) {
    user (login: $USER_NAME) {
        following (first: 20, after: $AFTER) {
            pageInfo {
                hasNextPage
                endCursor
            }
            nodes {
                avatarUrl
                name
                login
                isFollowingViewer
                url
                followers {
                    totalCount
                }
                following {
                    totalCount
                }
            }
        }
    }
}`;

export async function execute(username: string, githubToken?: string) {
    const result = [];

    let after = undefined;
    let hasNextPage = true;
    while (hasNextPage) {
        const res = await post({
            query: GQL,
            variables: {
                USER_NAME: username,
                AFTER: after,
            },
        }, githubToken ? {
            "Authorization": `Bearer ${githubToken}`
        } : {});


        const { pageInfo, nodes } = res.data.user.following;

        if (nodes.length === 0) {
            break;
        }

        result.push(...nodes.filter(node => !node.isFollowingViewer));

        if (result.length > 200) {
            break;
        }

        after = pageInfo.endCursor;
        hasNextPage = pageInfo.hasNextPage;
    }

    return result.map(i => {
        const r = {
            ...i,
        };
        delete r["isFollowingViewer"];

        return r;
    });
}

function post(body: any, headers: Record<string, string>): Promise<any> {
    return new Promise((resolve, reject) => {
        const req = https.request({
            hostname: 'api.github.com',
            port: 443,
            path: '/graphql',
            method: 'POST',
            headers: {
                "Accept": "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
                "user-agent": "OOMOL Studio",
                ...headers,
            },
            agent: new https.Agent({
                rejectUnauthorized: false,
            }),
        }, (res) => {
            let data = "";

            res.on("data", (chunk) => {
                data += chunk;
            });

            res.on("end", () => {
                if (res.statusCode >= 400) {
                    return reject(new Error(data));
                }

                return resolve(JSON.parse(data));
            });
        });

        req.on("error", (err) => {
            reject(err);
        });

        req.write(JSON.stringify(body));
        req.end();
    })
}
