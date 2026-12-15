// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

func PublishReviews(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	var data string
	switch trimmed := strings.TrimSpace(uaValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	otpRNG := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	otpValue := otpRNG.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", otpValue)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerPublishReviews(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /reviews/publish", func(w http.ResponseWriter, r *http.Request) { PublishReviews(w, r) })
}
