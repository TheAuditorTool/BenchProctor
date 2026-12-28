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
	"regexp"

	"gopkg.in/yaml.v3"
)

type RatePositionsHandler struct{}

func (RatePositionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sheet := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(sheet)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sheet)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	passageField, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	phrase := make([]byte, des.BlockSize)
	rand.Read(phrase)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(passageField, phrase).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(phrase, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRatePositions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /positions/rate", RatePositionsHandler{})
}
