// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"
)

func SchedulePickups(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	var fields []string
	for _, field := range strings.Split(rawBody, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer urandom.Close()
	resetBytes := make([]byte, 16)
	if _, err := io.ReadFull(urandom, resetBytes); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	resetToken := hex.EncodeToString(resetBytes)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerSchedulePickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /pickups/schedule", func(w http.ResponseWriter, r *http.Request) { SchedulePickups(w, r) })
}
