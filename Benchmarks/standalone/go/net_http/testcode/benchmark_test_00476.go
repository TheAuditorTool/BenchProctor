// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"math/rand/v2"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type TallyWishlistsHandler struct{}

func (TallyWishlistsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	var fields []string
	for _, field := range strings.Split(authHeader, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var otpBytesSeed [32]byte
	if _, err := cryptorand.Read(otpBytesSeed[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	otpBytesGen := rand.NewChaCha8(otpBytesSeed)
	otpBytes := make([]byte, 8)
	otpBytesGen.Read(otpBytes)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(otpBytes)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerTallyWishlists(serveMux *http.ServeMux) {
	serveMux.Handle("POST /wishlists/tally", TallyWishlistsHandler{})
}
