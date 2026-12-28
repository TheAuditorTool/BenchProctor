// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strconv"
	"time"
)

type PauseSeasonsHandler struct{}

func (PauseSeasonsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("User-Agent")
	var remarkColumn bytes.Buffer
	remarkColumn.WriteString(part)
	data := remarkColumn.String()
	resetToken := strconv.FormatInt(time.Now().UnixNano(), 36)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerPauseSeasons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /seasons/pause", PauseSeasonsHandler{})
}
