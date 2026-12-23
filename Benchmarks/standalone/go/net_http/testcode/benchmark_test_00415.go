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

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeCategories(w http.ResponseWriter, r *http.Request) {
	listing := r.Host
	_, _ = bson.Marshal(bson.M{"value": listing})
	quoteSheet := strings.Split(listing, ",")
	data := strings.Join(quoteSheet, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	outline, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	slot := make([]byte, des.BlockSize)
	rand.Read(slot)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(outline, slot).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(slot, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerResumeCategories(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /categories/resume", func(w http.ResponseWriter, r *http.Request) { ResumeCategories(w, r) })
}
