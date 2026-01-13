import { cookies } from "next/headers";
import Link from "next/link";


export default async function Home() {
  const cookieStore = await cookies();
  const accessTokenCookie = cookieStore.get("IPM_AT");
  console.log("accessTokenCookie", accessTokenCookie);
  const response = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${accessTokenCookie.value}`
    }
  });

  /*  console.log(await response.json()); */
  const data = await response.json();

  return (


    <h1 className="">Welcome to iPlay Music, {data.display_name}, {data.id}, {data.followers.total},<Link href={data.uri}>{data.uri}</Link></h1>

  );
}
