// Boost-X entry checker: validates the four public quote URLs in POSTS.json.
import { readFileSync } from "node:fs";

type Post = { code: string; target: string; url: string };

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as {
  posts: Post[];
};

let ready = 0;
for (const post of data.posts) {
  const posted = /^https:\/\/x\.com\/pumagin\/status\/\d+$/.test(post.url);
  console.log(`${post.code} -> ${post.target} : ${posted ? post.url : "PENDING"}`);
  if (posted) ready += 1;
}
console.log(`Boost-X quotes ready: ${ready}/${data.posts.length}`);
if (ready !== data.posts.length) {
  console.log("Fill every url with the public quote URL before submitting.");
}
