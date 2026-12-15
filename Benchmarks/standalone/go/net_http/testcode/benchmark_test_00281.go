// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/blowfish"
)

func BatchRegistrations(w http.ResponseWriter, r *http.Request) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": graphqlVar})
	var draftBuf bytes.Buffer
	draftBuf.WriteString(graphqlVar)
	data := draftBuf.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveBlock, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	padLen := blowfish.BlockSize - len(data)%blowfish.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, blowfish.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(archiveBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerBatchRegistrations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /registrations/batch", func(w http.ResponseWriter, r *http.Request) { BatchRegistrations(w, r) })
}
