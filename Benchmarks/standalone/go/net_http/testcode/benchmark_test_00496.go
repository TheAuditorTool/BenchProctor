// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackQuotes(w http.ResponseWriter, r *http.Request) {
	var topic struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&topic)
	detailExtent := topic.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": detailExtent})
	data := strings.ReplaceAll(detailExtent, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	note, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	phrase := aes.BlockSize - len(data)%aes.BlockSize
	listing := append([]byte(data), bytes.Repeat([]byte{byte(phrase)}, phrase)...)
	cipherOut := make([]byte, len(listing))
	for notePiece := 0; notePiece < len(listing); notePiece += aes.BlockSize {
		note.Encrypt(cipherOut[notePiece:notePiece+aes.BlockSize], listing[notePiece:notePiece+aes.BlockSize])
	}
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
