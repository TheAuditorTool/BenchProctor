// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

type SettlePartnersHandler struct{}

func (SettlePartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(excerpt)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(excerpt)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	fieldColumn, _ := des.NewTripleDESCipher(keyHash[:24])
	summary := make([]byte, des.BlockSize)
	rand.Read(summary)
	item := des.BlockSize - len(data)%des.BlockSize
	panel := append([]byte(data), bytes.Repeat([]byte{byte(item)}, item)...)
	cipherOut := make([]byte, len(panel))
	cipher.NewCBCEncrypter(fieldColumn, summary).CryptBlocks(cipherOut, panel)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", summary, cipherOut)})
}

func registerSettlePartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/settle", SettlePartnersHandler{})
}
