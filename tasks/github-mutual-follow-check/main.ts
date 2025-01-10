import type { Context } from "@oomol/types/oocana";
import { execute } from "../../src";

type BlockContext = Context<Inputs, Outputs>;
type Inputs = Readonly<{
    username: string,
    githubToken: string
}>;
type Outputs = Readonly<{ output: unknown }>;

export default async function(params: Inputs, context: BlockContext): Promise<Outputs> {
    const { username, githubToken } = params;
    const result = await execute(username, githubToken);

    if (result.length) {
        const r = result.slice(0, 50);
        context.preview({
            type: "html",
            data: `<!DOCTYPE html>
            <html lang='en'>
            <head>
                <meta charset='UTF-8'>
                <title>User List</title>
                <style>
                    table {
                        width: 100%;
                    }
                    table, th, td {
                        border: 1px solid black;
                    }
                </style>
            </head>
            <body>
                <table>
                    <thead>
                        <tr>
                            <th>Avater</th>
                            <th>Name</th>
                            <th>Followers</th>
                            <th>Following</th>
                        </tr>
                    </thead>
                    <tbody id='tbody'>
                    </tbody>
                </table>
            </body>
            <script>
                const list = ${JSON.stringify(r)};
    
                const tbody = document.getElementById('tbody');
    
                list.forEach(item => {
                    const tr = document.createElement('tr');
    
                    {
                        const avaterTD = document.createElement('td');
                        const img = document.createElement('img');
                        img.src = item.avatarUrl;
                        img.width = 60;
                        avaterTD.appendChild(img);
                        tr.appendChild(avaterTD);
                    }
    
                    {
                        const name = document.createElement('td');
                        const a = document.createElement('a');
                        a.href = item.url;
                        a.target = '_blank'
                        a.textContent = item.name || item.login;
                        name.appendChild(a);
                        tr.appendChild(name);
                    }
    
                    {
                        const followers = document.createElement('td');
                        const span = document.createElement('span');
                        span.textContent = item.followers.totalCount;
                        followers.appendChild(span);
                        tr.appendChild(followers);
                    }
    
                    {
                        const following = document.createElement('td');
                        const span = document.createElement('span');
                        span.textContent = item.following.totalCount;
                        following.appendChild(span);
                        tr.appendChild(following)
                    }
    
                    tbody.appendChild(tr);
                });
    
            </script>
            </html>` 
        });
    } else {
        context.preview({
            type: "text",
            data: "All followers are mutual."
        });
    }

    return {
        output: JSON.stringify(result),
    }
};
