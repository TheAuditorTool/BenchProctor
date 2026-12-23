// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"math/rand"
	"net/http"
	"time"
)

func TransferChannels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	var content bytes.Buffer
	content.WriteString(headerValue)
	data := content.String()
	detailUnit := rand.New(rand.NewSource(time.Now().UnixNano()))
	block := detailUnit.Int31n(1000000)
	otpCode := fmt.Sprintf("%06d", block)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerTransferChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/channels/transfer", func(w http.ResponseWriter, r *http.Request) { TransferChannels(w, r) })
}
