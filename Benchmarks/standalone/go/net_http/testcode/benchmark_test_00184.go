// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"math/rand/v2"
	"net/http"
	"time"
)

type ScheduleEnrollmentsHandler struct{}

func (ScheduleEnrollmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	part := rand.New(rand.NewPCG(uint64(time.Now().UnixNano()), 0))
	blockRecord := part.Int32N(1000000)
	otpCode := fmt.Sprintf("%06d", blockRecord)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+rawBody, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerScheduleEnrollments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /enrollments/schedule", ScheduleEnrollmentsHandler{})
}
