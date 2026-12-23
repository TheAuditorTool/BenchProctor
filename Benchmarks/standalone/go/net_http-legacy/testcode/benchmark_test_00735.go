// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"golang.org/x/crypto/chacha20poly1305"
)

func NotifyBatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(forwardedHost)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	excerpt, err := chacha20poly1305.NewX(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	contentSheet := make([]byte, excerpt.NonceSize())
	rand.Read(contentSheet)
	cipherOut := excerpt.Seal(contentSheet, contentSheet, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "xchacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerNotifyBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/batches/notify", func(w http.ResponseWriter, r *http.Request) { NotifyBatches(w, r) })
}
