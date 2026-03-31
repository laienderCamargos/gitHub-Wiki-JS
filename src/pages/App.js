import gitLogo from "../assets/github.png";
import { Container } from "./styles";
import Input from "../components/Input";
import Button from "../components/Button";
import ItemRepo from "../components/ItemRepo";
import { useState } from "react";
import { api } from "../services/api";

function App() {
  const [currentRepo, setCurrentRepo] = useState("");
  const [repos, setRepos] = useState([]);

  const handleSearchRepo = async () => {
    const repo = currentRepo.trim();
    if (!repo) {
      alert("Informe usuário/reposório no formato owner/repo");
      return;
    }

    try {
      const { data } = await api.get(`/repos/${repo}`);

      if (data.id) {
        const isExists = repos.find((r) => r.id === data.id);
        if (!isExists) {
          setRepos((prev) => [...prev, data]);
          setCurrentRepo("");
          return;
        }
        if (isExists) {
          alert("Repositório já adicionado");
          return;
        }
      }
    } catch (error) {
      if (error.response?.status === 404) {
        alert("Repositório não encontrado");
      } else {
        alert("Erro ao buscar repositório. Tente novamente.");
      }
    }
  };

  const handelRemoveRepo = (id) => {
    const updatedRepos = repos.filter((repo) => repo.id !== id);
    setRepos(updatedRepos);
  }
  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="GitHub Logo" />
      <Input
        value={currentRepo}
        onChange={(e) => setCurrentRepo(e.target.value)}
      />
      <Button onClick={handleSearchRepo} />
      {repos.map((repo) => (
        <ItemRepo handelRemoveRepo ={handelRemoveRepo} repo={repo} />
      ))}
    </Container>
  );
}

export default App;
