// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"golang.org/x/crypto/chacha20poly1305"
)

type EstimateArticlesHandler struct{}

func (EstimateArticlesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	var summary strings.Builder
	fmt.Fprintf(&summary, "%s", forwardedHost)
	data := summary.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sectionCard, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	panel := make([]byte, sectionCard.NonceSize())
	rand.Read(panel)
	cipherOut := sectionCard.Seal(panel, panel, []byte(data), nil)
	RespondJSON(w, http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerEstimateArticles(serveMux *http.ServeMux) {
	serveMux.Handle("/articles/estimate", EstimateArticlesHandler{})
}
