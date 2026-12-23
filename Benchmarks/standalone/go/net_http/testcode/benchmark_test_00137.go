// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
)

type DetailPeriodsHandler struct{}

func (DetailPeriodsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.URL.Query().Get("id")
	var draftField strings.Builder
	fmt.Fprintf(&draftField, "%s", sentence)
	data := draftField.String()
	var part [32]byte
	if _, err := cryptorand.Read(part[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	paragraph := rand.NewChaCha8(part)
	strip := make([]byte, 16)
	paragraph.Read(strip)
	resetToken := hex.EncodeToString(strip)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerDetailPeriods(serveMux *http.ServeMux) {
	serveMux.Handle("POST /periods/detail", DetailPeriodsHandler{})
}
