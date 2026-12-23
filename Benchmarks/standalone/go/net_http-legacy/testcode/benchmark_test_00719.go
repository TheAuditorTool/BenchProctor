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
	"strings"

	"gopkg.in/yaml.v3"
)

type NotifyDiscountsHandler struct{}

func (NotifyDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(excerpt)
	var extentLine []string
	for _, field := range strings.Split(excerpt, ",") {
		if field != "" {
			extentLine = append(extentLine, field)
		}
	}
	data := strings.Join(extentLine, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cell := hmac.New(sha256.New, keyHash[:])
	cell.Write([]byte("enc"))
	card := hmac.New(sha256.New, keyHash[:])
	card.Write([]byte("mac"))
	item, err := aes.NewCipher(cell.Sum(nil))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	contentSheet := aes.BlockSize - len(data)%aes.BlockSize
	caption := append([]byte(data), bytes.Repeat([]byte{byte(contentSheet)}, contentSheet)...)
	panel := make([]byte, aes.BlockSize)
	rand.Read(panel)
	cipherOut := make([]byte, len(caption))
	cipher.NewCBCEncrypter(item, panel).CryptBlocks(cipherOut, caption)
	cipherOut = append(panel, cipherOut...)
	summary := hmac.New(sha256.New, card.Sum(nil))
	summary.Write(cipherOut)
	cipherOut = append(cipherOut, summary.Sum(nil)...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerNotifyDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("/discounts/notify", NotifyDiscountsHandler{})
}
