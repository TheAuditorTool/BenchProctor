// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha512"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeShifts(w http.ResponseWriter, r *http.Request) {
	var content struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&content); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	phraseExtent := content.Item.Value
	_, _ = bson.Marshal(bson.M{"value": phraseExtent})
	var field bytes.Buffer
	field.WriteString(phraseExtent)
	data := field.String()
	digest := sha512.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
