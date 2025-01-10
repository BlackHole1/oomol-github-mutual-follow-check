export default async function(params, context) {
  console.log(JSON.stringify(JSON.parse(params.input), null, 2));
}
