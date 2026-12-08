import { useActionState, useId, useState } from 'react';
import style from './Post.module.css';
import z from 'zod';
import { addPost } from '../../queries/post.query';

const postSchema = z.object({
    title: z.string().trim().min(1,),
    content: z.string().trim().min(1,),
    tags: z.array(z.string().trim().min(1,)).optional().default([]),
    author: z.string().trim().min(1,)
});

type PostFormState = {
  message: string | null;
}

export default function PostFrom() {
  const inputId = useId();
  const [nbTag, setNbTag] = useState(1);

  const handlePostSubmit =  async (state : PostFormState, formData : FormData) : Promise<PostFormState> => {
    const rawData = {
      ...Object.fromEntries(formData.entries()),
      tags: formData.getAll('tags').filter(tag => tag.toString().trim() !== '')
    }
    const { success, data, error } = await postSchema.safeParseAsync(rawData);

    await (new Promise((resolve) => setTimeout(resolve, 1_000)))

    if(!success) {
      console.log(z.prettifyError(error));
      return {
        message: 'Vos données sont en erreurs ! Recommence !'
      };
    }

    const result = await addPost(data);
    return {
      message: `Poste ajouté avec l'id ${result.id}`
    };
  }

  const [state, handleAction, isPending] = useActionState(handlePostSubmit, { message: null});

  return (
    <form className={style['post-from']} action={handleAction}>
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
        <button type='submit' disabled={isPending}>Valider</button>
        {!isPending && state.message && (
          <span>{state.message}</span>
        )}
      </div>
    </form>
  );
}