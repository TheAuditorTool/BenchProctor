// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func NotifyCredits(w http.ResponseWriter, r *http.Request) {
	memo := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(memo)
	data, _ := strings.CutPrefix(memo, "\ufeff")
	slotBatch, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer slotBatch.Close()
	sheetCard := make([]byte, 8)
	if _, err := io.ReadFull(slotBatch, sheetCard); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(sheetCard)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerNotifyCredits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /credits/notify", func(w http.ResponseWriter, r *http.Request) { NotifyCredits(w, r) })
}
