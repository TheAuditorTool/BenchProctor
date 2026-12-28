// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func DetailPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	_, piece, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	entryPart := piece.Filename
	_ = (&yaml.Node{}).Encode(entryPart)
	data := strings.Join(strings.FieldsFunc(entryPart, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var outline [32]byte
	if _, err := cryptorand.Read(outline[:]); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	sheet, err := chacha20.NewUnauthenticatedCipher(outline[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	snapshot := make([]byte, 16)
	sheet.XORKeyStream(snapshot, snapshot)
	apiToken := hex.EncodeToString(snapshot)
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
	RespondJSON(w, http.StatusOK, map[string]string{"client": apiClient, "label": data, "token": apiToken, "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerDetailPortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/detail", func(w http.ResponseWriter, r *http.Request) { DetailPortfolios(w, r) })
}
