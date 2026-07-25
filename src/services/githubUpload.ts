export async function uploadImageToGitHub(file: File): Promise<string> {
  const owner = import.meta.env.VITE_GITHUB_OWNER;
  const repo = import.meta.env.VITE_GITHUB_REPO;
  const branch = import.meta.env.VITE_GITHUB_BRANCH || "main";
  const token = import.meta.env.VITE_GITHUB_TOKEN;

  console.log(
    "hii",
    import.meta.env.VITE_GITHUB_OWNER,
    import.meta.env.VITE_GITHUB_REPO,
  );

  // convert file to base64 (without the data: prefix)
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const safeName = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
  const path = `public/photos/${safeName}`;

  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
      },
      body: JSON.stringify({
        message: `Add photo ${safeName}`,
        content: base64,
        branch,
      }),
    },
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "GitHub upload failed");
  }

  const data = await res.json();
  return data.content.download_url; // this is the permanent image URL
}
