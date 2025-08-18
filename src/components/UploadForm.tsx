// 'use client'
import { put } from '@vercel/blob';
 
export default function Uploader() {
    // const [blob, setBlob] = useState<string[]>([]);
  async function uploadImage(formData: FormData) {
    'use server'
    const imageFile = formData.get('image') as File;
    const result = await put(imageFile.name, imageFile, {
      access: 'public',
      addRandomSuffix: true,
    });

    console.log(result);

    // setBlob((prev) => [...prev, result.url]);
  }
 
  return (
    <div>
        <form action={uploadImage}>
        <label htmlFor="image">Image</label>
        <input
            type="file"
            id="image"
            name="image"
            accept="image/jpeg, image/png, image/webp"
            required
        />
        <button>Upload</button>
        </form>
        {/* {blob.map((url) => (
          <Image key={url} src={url} alt="Uploaded image" width={500} height={500} />
        ))} */}
    </div>
  );
}