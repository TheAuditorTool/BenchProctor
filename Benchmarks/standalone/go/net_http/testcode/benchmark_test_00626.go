// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
)

func ReconcileCredits(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	data, _ := strings.CutPrefix(uaValue, "\ufeff")
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer urandom.Close()
	otpBytes := make([]byte, 8)
	if _, err := io.ReadFull(urandom, otpBytes); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(otpBytes)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerReconcileCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /credits/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileCredits(w, r) })
}
