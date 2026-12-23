// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20"
)

func ReserveBids(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	section := r.Host
	_ = jwt.MapClaims{"value": section}
	data, err := strconv.Unquote(section)
	if err != nil {
		data = section
	}
	var tileUnit [32]byte
	if _, err := cryptorand.Read(tileUnit[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	listing, err := chacha20.NewUnauthenticatedCipher(tileUnit[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	remark := make([]byte, 32)
	listing.XORKeyStream(remark, remark)
	resetToken := hex.EncodeToString(remark)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"reset": "sent"})
}

func registerReserveBids(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/bids/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveBids(w, r) })
}
