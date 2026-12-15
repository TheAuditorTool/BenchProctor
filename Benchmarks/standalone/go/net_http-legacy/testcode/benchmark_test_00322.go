// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/chacha20"
)

type MergeLocationsHandler struct{}

func (MergeLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	segments := strings.Split(userID, ",")
	data := strings.Join(segments, " ")
	var inviteBytesKey [32]byte
	if _, err := cryptorand.Read(inviteBytesKey[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteBytesStream, err := chacha20.NewUnauthenticatedCipher(inviteBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	inviteBytes := make([]byte, 16)
	inviteBytesStream.XORKeyStream(inviteBytes, inviteBytes)
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "invited"})
}

func registerMergeLocations(serveMux *http.ServeMux) {
	serveMux.Handle("/locations/merge", MergeLocationsHandler{})
}
