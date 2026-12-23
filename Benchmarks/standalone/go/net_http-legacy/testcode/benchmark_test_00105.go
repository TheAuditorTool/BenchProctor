// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20"
)

type SummarizePaymentsHandler struct{}

func (SummarizePaymentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Values("X-Tag")
	var cellSlip string
	if len(listing) > 0 {
		cellSlip = listing[0]
	}
	_ = jwt.MapClaims{"value": cellSlip}
	data := strings.TrimFunc(cellSlip, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var section [32]byte
	if _, err := cryptorand.Read(section[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card, err := chacha20.NewUnauthenticatedCipher(section[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	content := make([]byte, 16)
	card.XORKeyStream(content, content)
	apiToken := hex.EncodeToString(content)
	clientSuffix := make([]byte, 6)
	if _, err := cryptorand.Read(clientSuffix); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	apiClient := "client-" + hex.EncodeToString(clientSuffix)
	apiTokenDigest := sha256.Sum256([]byte(apiToken))
	if _, err := DB.Exec("INSERT INTO api_keys (key_hash, owner) VALUES ($1, $2)", hex.EncodeToString(apiTokenDigest[:]), apiClient); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken})
}

func registerSummarizePayments(serveMux *http.ServeMux) {
	serveMux.Handle("/payments/summarize", SummarizePaymentsHandler{})
}
