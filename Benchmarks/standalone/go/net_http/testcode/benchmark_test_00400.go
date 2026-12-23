// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"encoding/json"
	"fmt"
	"math/big"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PauseUnits(w http.ResponseWriter, r *http.Request) {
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
	tile := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(tile, r) {
			return -1
		}
		return r
	}, nestedValue)
	cardPiece, err := rand.Int(rand.Reader, big.NewInt(1000000))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpCode := fmt.Sprintf("%06d", cardPiece.Int64())
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}
