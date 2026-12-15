// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"golang.org/x/crypto/chacha20poly1305"
	"gopkg.in/yaml.v3"
)

type ReassignDispatchesHandler struct{}

func (ReassignDispatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	var data string
	switch trimmed := strings.TrimSpace(rawBody); {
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
	tokenAEAD, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	if len(sealed) < tokenAEAD.NonceSize() {
		http.Error(w, "malformed token", http.StatusBadRequest)
		return
	}
	plainOut, err := tokenAEAD.Open(nil, sealed[:tokenAEAD.NonceSize()], sealed[tokenAEAD.NonceSize():], nil)
	if err != nil {
		http.Error(w, "token rejected", http.StatusBadRequest)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"plain": string(plainOut)})
}

func registerReassignDispatches(serveMux *http.ServeMux) {
	serveMux.Handle("/dispatches/reassign", ReassignDispatchesHandler{})
}
