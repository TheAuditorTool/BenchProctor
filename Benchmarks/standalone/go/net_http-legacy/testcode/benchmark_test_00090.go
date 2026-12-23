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

	"gopkg.in/yaml.v3"
)

func ReassignLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(item)
	var memoStack []string
	for _, field := range strings.Split(item, ",") {
		if field != "" {
			memoStack = append(memoStack, field)
		}
	}
	data := strings.Join(memoStack, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	caption, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	excerpt := make([]byte, des.BlockSize)
	rand.Read(excerpt)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(caption, excerpt).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(excerpt, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
