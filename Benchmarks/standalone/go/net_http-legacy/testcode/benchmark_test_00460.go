// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func UpdateListings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	remarkExtent := string(item)
	_ = (&yaml.Node{}).Encode(remarkExtent)
	data := strings.ReplaceAll(remarkExtent, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	card, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(card, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerUpdateListings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/listings/update", func(w http.ResponseWriter, r *http.Request) { UpdateListings(w, r) })
}
