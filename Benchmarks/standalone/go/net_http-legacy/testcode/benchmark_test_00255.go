// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func TransferTickets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var card struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&card); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	pieceStrip := card.Item.Value
	_ = jwt.MapClaims{"value": pieceStrip}
	data := strings.ReplaceAll(pieceStrip, "\x00", "")
	listing := rand.New(rand.NewSource(time.Now().UnixNano()))
	section := listing.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", section)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}
