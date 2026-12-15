// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
	"golang.org/x/crypto/chacha20poly1305"
)

func TallyForecasts(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": refererValue})
	var data string
	switch trimmed := strings.TrimSpace(refererValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	streamAEAD, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	nonce := make([]byte, streamAEAD.NonceSize())
	rand.Read(nonce)
	cipherOut := streamAEAD.Seal(nonce, nonce, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTallyForecasts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /forecasts/tally", func(w http.ResponseWriter, r *http.Request) { TallyForecasts(w, r) })
}
