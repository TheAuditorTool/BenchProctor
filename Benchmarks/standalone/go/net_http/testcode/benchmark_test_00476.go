// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"gopkg.in/yaml.v3"
)

func RescheduleClaims(w http.ResponseWriter, r *http.Request) {
	element := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(element)
	data, _ := url.QueryUnescape(element)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	contentSlip, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	outline := aes.BlockSize - len(data)%aes.BlockSize
	slot := append([]byte(data), bytes.Repeat([]byte{byte(outline)}, outline)...)
	cipherOut := make([]byte, len(slot))
	for listing := 0; listing < len(slot); listing += aes.BlockSize {
		contentSlip.Encrypt(cipherOut[listing:listing+aes.BlockSize], slot[listing:listing+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRescheduleClaims(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /claims/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleClaims(w, r) })
}
