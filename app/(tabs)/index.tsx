   import { useState, useEffect } from "react";
  import {  Text, View,FlatList, TouchableOpacity, StyleSheet } from "react-native";
  import AsyncStorage from "@react-native-async-storage/async-storage"
import Index from '../../scripts/reset-project';

  type Book = {
    id : string,
    name : string,
    price : string
  }
  export default function Home(){
   const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
      loadbook()
    }, [])

    async function loadbook(){
      const data = await AsyncStorage.getItem("book")
      if(data !== null){
        setAllBook(JSON.parse(data))
      }
    }

    async function  removeBook(id:string) {
      const newBook = allBook.filter((_, i) => _.id != id)
      await AsyncStorage.setItem("book", JSON.stringify(newBook))
      setAllBook(newBook)
    }

     return(
         <View>

             <FlatList
               data={allBook}
               keyExtractor={(item) => item.id.toString()}
               renderItem={({item})=>(
               <View style={myStyle.box1}>
                  <Text style={{fontWeight:"600"}}>รหัส : {item.id}</Text>
                  <Text style={{fontWeight:"600"}}>เรื่อง : {item.name}</Text>
                  <Text style={{fontWeight:"600"}}>ราคา : {item.price}</Text>
                  <TouchableOpacity style={myStyle.rebutton} onPress={() => removeBook(item.id)}>
                     <Text style={{color:"white",fontWeight:"800"}}>ลบ</Text>
                  </TouchableOpacity>
               </View>
               )}
             />                 

         </View>
     )
  }

  const myStyle = StyleSheet.create({
    rebutton:{
      width:"80%",
      height:35,
      backgroundColor:"#FF6666",
      alignItems:"center",
      justifyContent:"center"
    },
    box1:{
      flex:1,
      alignItems:"center",
      justifyContent:"center",
      gap:10
    }
  })