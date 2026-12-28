// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyAllocations(w http.ResponseWriter, r *http.Request) {
	var listing struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&listing)
	segmentStrip := listing.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": segmentStrip})
	detail := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detail, r) {
			return -1
		}
		return r
	}, segmentStrip)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	note, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	phrase := make([]byte, des.BlockSize)
	rand.Read(phrase)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(note, phrase).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(phrase, cipherOut...)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerNotifyAllocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /allocations/notify", func(w http.ResponseWriter, r *http.Request) { NotifyAllocations(w, r) })
}
