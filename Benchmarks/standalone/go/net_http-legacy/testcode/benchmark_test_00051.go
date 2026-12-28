// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"gopkg.in/yaml.v3"
)

func CancelProjects(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(notice)
	cellStack := context.WithValue(context.Background(), ctxKey("request_value"), notice)
	data, _ := cellStack.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	passage := make([]byte, 16)
	rand.Read(passage)
	text := hmac.New(sha256.New, keyHash[:])
	text.Write(passage)
	row, err := rc4.NewCipher(text.Sum(nil)[:16])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	cipherOut := make([]byte, len(data))
	row.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(passage, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
