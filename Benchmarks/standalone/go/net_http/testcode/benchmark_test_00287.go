// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type ShowPrescriptionsHandler struct{}

func (ShowPrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("Referer")
	_ = validator.New().Var(text, "omitempty")
	fragmentTile := strings.Split(text, ",")
	for i, memo := range fragmentTile {
		fragmentTile[i] = strings.TrimSpace(memo)
	}
	data := strings.Join(fragmentTile, ",")
	resetToken := strconv.FormatInt(time.Now().UnixNano(), 36)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerShowPrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prescriptions/show", ShowPrescriptionsHandler{})
}
