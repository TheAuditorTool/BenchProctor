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
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

type MergeTimesheetsHandler struct{}

func (MergeTimesheetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(phrase)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(phrase)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	topicBatch := hmac.New(sha256.New, keyHash[:])
	topicBatch.Write([]byte("enc"))
	listing := hmac.New(sha256.New, keyHash[:])
	listing.Write([]byte("mac"))
	topic, err := aes.NewCipher(topicBatch.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detail := aes.BlockSize - len(data)%aes.BlockSize
	stripSheet := append([]byte(data), bytes.Repeat([]byte{byte(detail)}, detail)...)
	item := make([]byte, aes.BlockSize)
	rand.Read(item)
	cipherOut := make([]byte, len(stripSheet))
	cipher.NewCBCEncrypter(topic, item).CryptBlocks(cipherOut, stripSheet)
	cipherOut = append(item, cipherOut...)
	note := hmac.New(sha256.New, listing.Sum(nil))
	note.Write(cipherOut)
	cipherOut = append(cipherOut, note.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerMergeTimesheets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /timesheets/merge", MergeTimesheetsHandler{})
}
