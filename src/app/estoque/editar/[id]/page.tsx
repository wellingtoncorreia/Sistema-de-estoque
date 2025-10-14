'use client'
import NavBar from '@/app/components/navbar';
import { withAuth } from '@/app/components/withAuth';
import FormularioEstoque from '@/app/components/FormularioEstoque';

function PaginaEdicao({ params }: { params: { id: string } }) {
  // Renderiza o mesmo formulário, mas passando o ID da URL
  // O formulário vai saber que está em modo "edição"
  return (
    <section className='h-screen'>
      <NavBar texto={ "Edição de EsFormularioEstoque" } />
      <FormularioEstoque id={params.id} />
    </section>
  );
}

export default withAuth(PaginaEdicao);