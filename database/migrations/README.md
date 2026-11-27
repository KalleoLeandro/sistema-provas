# Migração consolidada

Execute [20261126_consolidada.sql](20261126_consolidada.sql) no MySQL 8.4, antes de atualizar a aplicação. O script reúne as migrações de assuntos, provas configuráveis e troca obrigatória de senha de 28 e 29 de outubro de 2026. O banco deve ter a estrutura anterior a essas três migrações ou já ter recebido parte delas.

Com o serviço `banco` em execução, faça um backup e interrompa as gravações da aplicação durante a migração. Na raiz do repositório, execute no PowerShell:

```powershell
Get-Content -Raw -Encoding UTF8 database/migrations/20261126_consolidada.sql |
  docker compose exec -T banco sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql --default-character-set=utf8mb4 -u root "$MYSQL_DATABASE"'
```

O script preenche o assunto `Geral` para os registros anteriores, preserva as senhas existentes e exige a troca no próximo acesso de administradores e professores que ainda não tinham essa coluna. O estado de troca de senha já registrado é preservado. A migração pode ser reaplicada.

Em volumes novos, o Docker usa `database/init.sql`, que já inclui o esquema atualizado.
