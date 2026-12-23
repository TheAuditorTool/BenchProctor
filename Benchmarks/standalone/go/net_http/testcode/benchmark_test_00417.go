// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func MergeSurveys(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	tile := strings.Split(cookieValue, ",")
	for i, clauseSlip := range tile {
		tile[i] = strings.TrimSpace(clauseSlip)
	}
	data := strings.Join(tile, ",")
	part := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	sentence := part.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", sentence)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}
