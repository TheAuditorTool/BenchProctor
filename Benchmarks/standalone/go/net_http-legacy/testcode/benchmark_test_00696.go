// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20poly1305"
)

type ShowRatingsHandler struct{}

func (ShowRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var panel struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&panel)
	recordCard := panel.Variables["input"]
	_ = jwt.MapClaims{"value": recordCard}
	card := context.WithValue(context.Background(), ctxKey("request_value"), recordCard)
	data, _ := card.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	item, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	caption := make([]byte, item.NonceSize())
	rand.Read(caption)
	cipherOut := item.Seal(caption, caption, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerShowRatings(serveMux *http.ServeMux) {
	serveMux.Handle("/ratings/show", ShowRatingsHandler{})
}
