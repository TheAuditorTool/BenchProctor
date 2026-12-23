// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func RateInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := strings.TrimFunc(authHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var section [32]byte
	if _, err := cryptorand.Read(section[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	contentStrip, err := chacha20.NewUnauthenticatedCipher(section[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	card := make([]byte, 16)
	contentStrip.XORKeyStream(card, card)
	apiToken := hex.EncodeToString(card)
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

func registerRateInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/installments/rate", func(w http.ResponseWriter, r *http.Request) { RateInstallments(w, r) })
}
