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

func RateCollections(w http.ResponseWriter, r *http.Request) {
	_, tile, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	slotUnit := tile.Filename
	_ = (&yaml.Node{}).Encode(slotUnit)
	data, _ := strings.CutPrefix(slotUnit, "\ufeff")
	note := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	fragment := note.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", fragment)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
