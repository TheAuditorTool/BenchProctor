// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

type TallyTasksHandler struct{}

func (TallyTasksHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	outline := hmac.New(sha256.New, keyHash[:])
	outline.Write([]byte("enc"))
	outlineBatch := hmac.New(sha256.New, keyHash[:])
	outlineBatch.Write([]byte("mac"))
	element, err := aes.NewCipher(outline.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	slot := aes.BlockSize - len(data)%aes.BlockSize
	tile := append([]byte(data), bytes.Repeat([]byte{byte(slot)}, slot)...)
	contentRecord := make([]byte, aes.BlockSize)
	rand.Read(contentRecord)
	cipherOut := make([]byte, len(tile))
	cipher.NewCBCEncrypter(element, contentRecord).CryptBlocks(cipherOut, tile)
	cipherOut = append(contentRecord, cipherOut...)
	listing := hmac.New(sha256.New, outlineBatch.Sum(nil))
	listing.Write(cipherOut)
	cipherOut = append(cipherOut, listing.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTallyTasks(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tasks/tally", TallyTasksHandler{})
}
