// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"io"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

type PlanLocationsHandler struct{}

func (PlanLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fragment, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fieldPiece := string(fragment)
	memo := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(memo, r) {
			return -1
		}
		return r
	}, fieldPiece)
	var tile [32]byte
	if _, err := cryptorand.Read(tile[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	text := rand.NewChaCha8(tile)
	postingStack := make([]byte, 16)
	text.Read(postingStack)
	inviteCode := hex.EncodeToString(postingStack)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerPlanLocations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /locations/plan", PlanLocationsHandler{})
}
