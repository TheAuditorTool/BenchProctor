// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"
)

type HoldSuppliersHandler struct{}

func (HoldSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("X-Custom-Header")
	var data string
	switch cardSlip := strings.TrimSpace(slot); {
	case cardSlip == "":
		data = ""
	case len(cardSlip) > 65536:
		data = cardSlip[:65536]
	default:
		data = cardSlip
	}
	var paragraph [32]byte
	if _, err := cryptorand.Read(paragraph[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	detail := rand.NewChaCha8(paragraph)
	strip := make([]byte, 16)
	detail.Read(strip)
	inviteCode := hex.EncodeToString(strip)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerHoldSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /suppliers/hold", HoldSuppliersHandler{})
}
