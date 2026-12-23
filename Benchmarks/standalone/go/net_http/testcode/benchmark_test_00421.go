// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"io"
	"math/rand/v2"
	"net/http"
)

func UpdateInspections(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	var paragraph [32]byte
	if _, err := cryptorand.Read(paragraph[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	noteRow := rand.NewChaCha8(paragraph)
	part := make([]byte, 8)
	noteRow.Read(part)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(part)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+rawBody, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerUpdateInspections(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /inspections/update", func(w http.ResponseWriter, r *http.Request) { UpdateInspections(w, r) })
}
