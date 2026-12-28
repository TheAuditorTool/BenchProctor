// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func CancelVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": row}
	var data string
	switch trimmed := strings.TrimSpace(row); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	panelSheet, err := aes.NewCipher(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	passage, err := cipher.NewGCM(panelSheet)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < passage.NonceSize() {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut, err := passage.Open(nil, sealed[:passage.NonceSize()], sealed[passage.NonceSize():], nil)
	if err != nil {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerCancelVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/venues/cancel", func(w http.ResponseWriter, r *http.Request) { CancelVenues(w, r) })
}
