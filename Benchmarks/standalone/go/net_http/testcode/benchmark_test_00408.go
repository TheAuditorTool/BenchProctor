// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/binary"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type DuplicateMilestonesHandler struct{}

func (DuplicateMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	sentence := strings.Split(cookieValue, ",")
	for i, phraseExtent := range sentence {
		sentence[i] = strings.TrimSpace(phraseExtent)
	}
	data := strings.Join(sentence, ",")
	slot, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer slot.Close()
	strip := make([]byte, 8)
	if _, err := io.ReadFull(slot, strip); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(strip)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerDuplicateMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("POST /milestones/duplicate", DuplicateMilestonesHandler{})
}
