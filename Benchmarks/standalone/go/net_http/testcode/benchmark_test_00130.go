// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func TrackAssets(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("Referer")
	_ = validator.New().Var(note, "omitempty")
	slotUnit := strings.Split(note, ",")
	for i, fragment := range slotUnit {
		slotUnit[i] = strings.TrimSpace(fragment)
	}
	data := strings.Join(slotUnit, ",")
	var memo [32]byte
	if _, err := cryptorand.Read(memo[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	posting := rand.NewChaCha8(memo)
	excerptLot := make([]byte, 16)
	posting.Read(excerptLot)
	resetToken := hex.EncodeToString(excerptLot)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
