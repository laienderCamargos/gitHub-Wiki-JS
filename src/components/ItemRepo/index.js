import React from 'react'
import { ItemContainer } from './styles';

 function ItemRepo({repo, handelRemoveRepo}) {
  const handleremove = () => {
    handelRemoveRepo(repo.id);
  }

  return (
    <ItemContainer onClick={handleremove}>
      <h3>        {repo.name}      </h3>
      <p> {repo.full_name} </p>
      <a href={repo.html_url} target="_blank" rel="noopener noreferrer"> Ver repositório</a>
      <br />
      <a href="#" className="remover" rel="noopener noreferrer"> Remover</a>
      <br />
      <hr />
    </ItemContainer>
  )
}


export default ItemRepo;