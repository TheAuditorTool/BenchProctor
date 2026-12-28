// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"
)

type CreateParcelsHandler struct{}

func (CreateParcelsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := strings.TrimPrefix(r.URL.Path, "/parcels/create/")
	data := strings.ReplaceAll(row, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	elementLeaf, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	passage := make([]byte, des.BlockSize)
	rand.Read(passage)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(elementLeaf, passage).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(passage, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerCreateParcels(serveMux *http.ServeMux) {
	serveMux.Handle("/parcels/create/", CreateParcelsHandler{})
}
