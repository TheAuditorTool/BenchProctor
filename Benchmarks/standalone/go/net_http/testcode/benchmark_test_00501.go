// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func ReserveBadges(w http.ResponseWriter, r *http.Request) {
	var note struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&note)
	chunkBlock := note.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": chunkBlock})
	data := strings.ReplaceAll(chunkBlock, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing := make([]byte, sheet.NonceSize())
	rand.Read(listing)
	cipherOut := sheet.Seal(listing, listing, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
