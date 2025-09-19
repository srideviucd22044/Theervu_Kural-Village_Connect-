const firebaseConfig = {
    apiKey: "AIzaSyDHwpomFuqx_VBh947l8Ksm_M-ma-vuNkM",
    authDomain: "village-connect-1d9a5.firebaseapp.com",
    databaseURL: "https://village-connect-1d9a5-default-rtdb.firebaseio.com",
    projectId: "village-connect-1d9a5",
    storageBucket: "village-connect-1d9a5.firebasestorage.app",
    messagingSenderId: "411596736569",
    appId: "1:411596736569:web:1bc41a8fe7b1af1ed2a5e8",
    measurementId: "G-PSSH5H9T3D"
  };
  firebase.initializeApp(firebaseConfig);
  var villageconnectDB=firebase.database().ref('villageconnect');
  document.getElementById('villageconnect').addEventListener('signup',signupForm);

  function signupForm(e){
    e.preventDefault();
    var name=getElementVal('name');
    var password=getElementVal('password');
    console.log(name,password);
  }
  const getElementVal=(id)=>{
    return document.getElementById(id).value;
  };