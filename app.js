// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDTaOPCFlRrSwRicFlA1hQDnihUE7SVjjc",
  authDomain: "complaint-management-sys-eebe5.firebaseapp.com",
  projectId: "complaint-management-sys-eebe5",
  storageBucket: "complaint-management-sys-eebe5.appspot.com",
  messagingSenderId: "131395423050",
  appId: "1:131395423050:web:7d0b8560abbc71c316cfb3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore
const db = firebase.firestore();

// collection reference
const complaintsRef = db.collection("complaints");

// function called by button
function addComplaint(){

  const name = document.getElementById("name").value.trim();
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();

  if(!name || !title || !description){
    alert("Please fill all fields");
    return;
  }

  complaintsRef.add({
    name:name,
    title:title,
    description:description,
    status:"Pending",
    date:new Date().toLocaleDateString()
  })

  .then(()=>{
      document.getElementById("name").value="";
      document.getElementById("title").value="";
      document.getElementById("description").value="";

      document.getElementById("successMsg").style.display="block";

      setTimeout(()=>{
        document.getElementById("successMsg").style.display="none";
      },3000);
  })

  .catch((error)=>{
      alert("Error submitting complaint: "+error.message);
  });

}