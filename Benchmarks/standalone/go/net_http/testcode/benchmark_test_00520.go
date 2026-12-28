// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha1"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignInstallments(w http.ResponseWriter, r *http.Request) {
	var section struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&section); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	itemPanel := section.Item.Value
	_, _ = bson.Marshal(bson.M{"value": itemPanel})
	var block bytes.Buffer
	block.WriteString(itemPanel)
	data := block.String()
	digest := sha1.New()
	io.WriteString(digest, data)
	hashStr := hex.EncodeToString(digest.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
