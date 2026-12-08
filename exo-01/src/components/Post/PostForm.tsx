import { useId, useState } from 'react';
import style from './Post.module.css';
import z from 'zod';

const postSchema = z.object({
    title: z.string().trim().min(1,),
    content: z.string().trim().min(1,),
    tags: z.array(z.string().trim().min(1,)).optional().default([]),
    author: z.string().trim().min(1,)
});


export default function PostFrom() {
  const inputId = useId();
  const [nbTag, setNbTag] = useState(1);

  const handlePostSubmit =  async (formData : FormData) => {
    const rawData = {
      ...Object.fromEntries(formData.entries()),
      tags: formData.getAll('tags')
    }
    const { success, data, error } = await postSchema.safeParseAsync(rawData);

    if(!success) {
      console.log(z.prettifyError(error));
    }

    console.log(data);
  }

  return (
    <form className={style['post-from']} action={handlePostSubmit}>
      <div>
        <label htmlFor={inputId + '-title'}>Titre</label>
        <input id={inputId + '-title'} type='text' name='title' />
      </div>
      <div>
        <label htmlFor={inputId + '-content'}>Contenu</label>
        <textarea id={inputId + '-content'} name='content' />
      </div>
      <div className='tag'>
        <label htmlFor={inputId + '-tag'}>Tags</label>
        <div id={inputId + '-tag'}>
          {Array.from({ length: nbTag}).map((_, index) => (
            <input key={index} aria-label={`Tag ${index + 1}`} type='text' name='tags' />
          ))}
          <button type='button' onClick={() => {setNbTag(nb => nb + 1)}}>+</button>
        </div>
      </div>
      <div>
        <label htmlFor={inputId + '-author'}>Auteur</label>
        <input id={inputId + '-author'} type='text' name='author' />
      </div>
      <div>
        <button type='submit'>Valider</button>
      </div>
    </form>
  );
}