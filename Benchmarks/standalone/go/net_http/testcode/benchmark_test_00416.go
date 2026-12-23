// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleCourses(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := rawBody
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	element, _ := des.NewTripleDESCipher(keyHash[:24])
	cellLine := make([]byte, des.BlockSize)
	rand.Read(cellLine)
	slot := des.BlockSize - len(data)%des.BlockSize
	record := append([]byte(data), bytes.Repeat([]byte{byte(slot)}, slot)...)
	cipherOut := make([]byte, len(record))
	cipher.NewCBCEncrypter(element, cellLine).CryptBlocks(cipherOut, record)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", cellLine, cipherOut)})
}

func registerRescheduleCourses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /courses/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleCourses(w, r) })
}
