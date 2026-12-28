// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20"
)

func ApprovePrograms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	content := r.Host
	_ = jwt.MapClaims{"value": content}
	data := content
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var phraseBlock [32]byte
	if _, err := cryptorand.Read(phraseBlock[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing, err := chacha20.NewUnauthenticatedCipher(phraseBlock[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	snapshot := make([]byte, 16)
	listing.XORKeyStream(snapshot, snapshot)
	resetToken := hex.EncodeToString(snapshot)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
