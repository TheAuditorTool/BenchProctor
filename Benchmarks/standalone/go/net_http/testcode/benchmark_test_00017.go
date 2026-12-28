// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"
	"time"
)

type TrackShipmentsHandler struct{}

func (TrackShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	text := r.PathValue("id")
	var sectionUnit strings.Builder
	fmt.Fprintf(&sectionUnit, "%s", text)
	data := sectionUnit.String()
	var tile [32]byte
	if _, err := cryptorand.Read(tile[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	fragment := rand.NewChaCha8(tile)
	part := make([]byte, 8)
	fragment.Read(part)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(part)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerTrackShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/track/{id}", TrackShipmentsHandler{})
}
