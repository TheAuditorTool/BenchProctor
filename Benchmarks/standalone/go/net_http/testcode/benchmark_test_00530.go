// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReserveSuppliers(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_, _ = bson.Marshal(bson.M{"value": nestedValue})
	data := strings.TrimFunc(nestedValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	contentSum := sha256.Sum256([]byte(data))
	hashStr := hex.EncodeToString(contentSum[:])
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReserveSuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /suppliers/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveSuppliers(w, r) })
}
