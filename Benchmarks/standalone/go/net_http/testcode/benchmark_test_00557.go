// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type EstimateAgreementsHandler struct{}

func (EstimateAgreementsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var phrase struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&phrase)
	blockExtent := phrase.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": blockExtent})
	detail := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detail, r) {
			return -1
		}
		return r
	}, blockExtent)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sheet, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	segmentBlock, err := cipher.NewGCM(sheet)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	recordUnit := make([]byte, segmentBlock.NonceSize())
	rand.Read(recordUnit)
	cipherOut := segmentBlock.Seal(recordUnit, recordUnit, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimateAgreements(serveMux *http.ServeMux) {
	serveMux.Handle("POST /agreements/estimate", EstimateAgreementsHandler{})
}
