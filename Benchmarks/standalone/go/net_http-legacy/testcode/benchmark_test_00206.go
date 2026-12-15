// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand"
	"net/http"
	"time"

	"gopkg.in/yaml.v3"
)

type SchedulePositionsHandler struct{}

func (SchedulePositionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	var data string
	if len(forwardedHost) > 0 {
		data = forwardedHost
	} else {
		data = "default"
	}
	otpRNG := rand.New(rand.NewSource(time.Now().UnixNano()))
	otpValue := otpRNG.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerSchedulePositions(serveMux *http.ServeMux) {
	serveMux.Handle("/positions/schedule", SchedulePositionsHandler{})
}
