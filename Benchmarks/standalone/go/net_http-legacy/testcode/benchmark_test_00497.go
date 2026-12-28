// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"io/ioutil"
	"net/http"
	"strconv"
	"time"

	"golang.org/x/crypto/chacha20"
)

type ResumeProductsHandler struct{}

func (ResumeProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data, err := strconv.Unquote(xmlBody)
	if err != nil {
		data = xmlBody
	}
	var sheet [32]byte
	if _, err := cryptorand.Read(sheet[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	fragmentStrip, err := chacha20.NewUnauthenticatedCipher(sheet[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	contentBlock := make([]byte, 8)
	fragmentStrip.XORKeyStream(contentBlock, contentBlock)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(contentBlock)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"status": "challenge_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerResumeProducts(serveMux *http.ServeMux) {
	serveMux.Handle("/products/resume", ResumeProductsHandler{})
}
