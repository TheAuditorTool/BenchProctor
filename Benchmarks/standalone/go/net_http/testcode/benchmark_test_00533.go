// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

func PrioritizeBookings(w http.ResponseWriter, r *http.Request) {
	note := r.PathValue("id")
	var sentenceRecord strings.Builder
	fmt.Fprintf(&sentenceRecord, "%s", note)
	data := sentenceRecord.String()
	text := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	memo := text.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", memo)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
