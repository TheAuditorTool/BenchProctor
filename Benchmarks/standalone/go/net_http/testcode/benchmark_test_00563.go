// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"fmt"
	"math/big"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

type SplitPartnersHandler struct{}

func (SplitPartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, text, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	snapshotRow := text.Filename
	_ = (&yaml.Node{}).Encode(snapshotRow)
	data, _ := strings.CutPrefix(snapshotRow, "\ufeff")
	note, err := rand.Int(rand.Reader, big.NewInt(1000000))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpCode := fmt.Sprintf("%06d", note.Int64())
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerSplitPartners(serveMux *http.ServeMux) {
	serveMux.Handle("POST /partners/split", SplitPartnersHandler{})
}
