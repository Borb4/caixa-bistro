// 1) Cole aqui a configuração do seu projeto Firebase
//    (Console do Firebase > Configurações do projeto > Seus apps > App da Web > Configuração do SDK).
//    Esses dados não são segredo: quem protege o caixa são as regras do arquivo firestore.rules.
//    Enquanto estiver "COLE_AQUI", o app abre em MODO DEMONSTRAÇÃO (dados só neste aparelho).
export const firebaseConfig = {
  apiKey: "AIzaSyCrVLCmpb84X_LQdLXOuT9KCISRPkFL8P4",
  authDomain: "caixa-bistro.firebaseapp.com",
  projectId: "caixa-bistro",
  storageBucket: "caixa-bistro.firebasestorage.app",
  messagingSenderId: "1048039195286",
  appId: "1:1048039195286:web:23220c34e9dee30e5678b7"
};

// 2) E-mails com acesso total (dono e administrador), em minúsculas.
//    Tem que ser a MESMA lista do firestore.rules. Eles veem tudo, fazem backup e liberam os funcionários (aba Ajustes).
export const emailsDonos = [
  "jvborba04@gmail.com",
  // "email-do-sogro@gmail.com",   <- tire as duas barras do começo e coloque o e-mail do dono
];
