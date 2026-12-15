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

type ShowOrdersHandler struct{}

func (ShowOrdersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, headerValue)
	urandom, err := os.Open("/dev/urandom")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer urandom.Close()
	buf := make([]byte, 32)
	if _, err := io.ReadFull(urandom, buf); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	resetToken := hex.EncodeToString(buf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerShowOrders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /orders/show", ShowOrdersHandler{})
}
