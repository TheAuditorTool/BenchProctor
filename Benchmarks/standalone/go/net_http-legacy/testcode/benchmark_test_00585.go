// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
)

func ActivateBatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var item struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&item)
	memoTile := item.Variables["input"]
	_ = jwt.MapClaims{"value": memoTile}
	caption := context.WithValue(context.Background(), ctxKey("request_value"), memoTile)
	data, _ := caption.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	card, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := make([]byte, des.BlockSize)
	rand.Read(summary)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(card, summary).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(summary, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
