import { ScrollView, View } from 'react-native';
import { Input } from '../../components/input';
import {useState, useEffect} from 'react';
 


type NF  = {
  ID: number;
  CHAVE_ACESSO: string;
  NUMERO: string;
  SERIE: string;

  EMITENTE: string;
  CNPJ_EMITENTE: string;

  DESTINATARIO: string;
  CNPJ_DESTINATARIO: string;

  DATA_EMISSAO: string;
  VALOR_TOTAL: number;

  STATUS: string;

};

function Search() {

  const [notas, setNotas] = useState<NF[]>([]);
  

  useEffect(()=> {
    async function buscarNotas(){
    const resposta = await fetch('http://192.168.0.131:3000/notas');


    }

    buscarNotas();

  }, []);

  return (
    <>
    <View>
    <Input placeholder="Search..."/>
    </View>
   
    <ScrollView>

    </ScrollView>
  



    </>

  );
}

export default Search;
