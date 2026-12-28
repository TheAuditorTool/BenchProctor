// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func SubmitPortfolios(w http.ResponseWriter, r *http.Request) {
	detail := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(detail)
	data := strings.Join(strings.FieldsFunc(detail, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segmentItem := make([]byte, 16)
	rand.Read(segmentItem)
	phrase := hmac.New(sha256.New, keyHash[:])
	phrase.Write(segmentItem)
	item, err := rc4.NewCipher(phrase.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	item.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(segmentItem, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
