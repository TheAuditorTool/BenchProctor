// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ShowInstallments(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, forwardedHost)
	resetToken := fmt.Sprintf("%d", rand.New(rand.NewSource(time.Now().UnixNano())).Intn(1000000))
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerShowInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /installments/show", func(w http.ResponseWriter, r *http.Request) { ShowInstallments(w, r) })
}
