'use client';

import { useFormularioEstoque } from "../hooks/useFormularioEstoque";

// A prop 'id' foi removida, pois não é mais necessária.
export default function FormularioEstoque() {
  // A chamada do hook foi simplificada. Não precisamos mais de 'id' ou 'isEditMode'.
  const { form, produtos, handleChange, handleSubmit, handleCancel } = useFormularioEstoque();

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-8">
        {/* O título agora é fixo, apenas para adicionar. */}
        <h1 className="text-2xl font-bold mb-6 text-center">
          Adicionar Item ao Estoque
        </h1>

        <div className="mb-4">
          <label htmlFor="idProduto" className="block text-gray-700 font-medium">Produto</label>
          <select
            name="idProduto"
            value={form.idProduto}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded mt-1 bg-white"
          >
            <option value="" disabled>Selecione um produto</option>
            {produtos.map(produto => (
              <option key={produto.id} value={produto.id}>
                {produto.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label htmlFor="localizacao" className="block text-gray-700 font-medium">Localização</label>
          <input type="text" name="localizacao" value={form.localizacao} onChange={handleChange} required className="w-full p-2 border rounded mt-1"/>
        </div>
        
        <div className="mb-6">
          <label htmlFor="quantidade" className="block text-gray-700 font-medium">Quantidade</label>
          <input type="number" name="quantidade" value={form.quantidade} onChange={handleChange} required className="w-full p-2 border rounded mt-1" min="0"/>
        </div>
        
        <div className="flex justify-end gap-4">
          <button type="button" onClick={handleCancel} className="bg-gray-200 py-2 px-4 rounded hover:bg-gray-300">
            Cancelar
          </button>
          {/* O texto do botão agora é fixo, apenas para salvar. */}
          <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}