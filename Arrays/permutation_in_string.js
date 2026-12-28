//we have two ways here, either we should simply use sorting and if we do not want to use sorting then we can simply maintain hash for both the strings
class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
       let hashS = Array(26).fill(0)
       let hashW = Array(26).fill(0)
       let length = s1.length

       for(let i=0; i<length; i++){
        hashS[s1.charCodeAt(i) - 97]++
        hashW[s2.charCodeAt(i) - 97]++

       } 

let i=0
let j = length - 1

while(j<s2.length){

    if(isHashSame(hashS, hashW)){
        return true
    }else{
         hashW[s2.charCodeAt(i) - 97]--
         i++
         j++
         hashW[s2.charCodeAt(j) - 97]++

    }

}
return false

    }
}



function isHashSame(hashS, hashW){
    for(let i =0 ; i<26; i++){

        if(hashS[i] !== hashW[i]){
            return false
        }

    }
    return true
}
