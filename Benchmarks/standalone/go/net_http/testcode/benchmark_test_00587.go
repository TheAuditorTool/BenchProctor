// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func ReopenVenues(w http.ResponseWriter, r *http.Request) {
	text := r.Header.Get("Authorization")
	passageExtent := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(passageExtent, r) {
			return -1
		}
		return r
	}, text)
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	panel, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	snapshot, _ := pem.Decode(panel)
	if snapshot == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	element, err := x509.ParsePKIXPublicKey(snapshot.Bytes)
	fragmentTile, listing := element.(*rsa.PublicKey)
	if err != nil || !listing {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	slot, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	cell := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(fragmentTile, crypto.SHA256, cell[:], slot); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	if fmt.Sprint(claims["iss"]) != "https://issuer.internal" || fmt.Sprint(claims["aud"]) != "orders-api" {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerReopenVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /venues/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenVenues(w, r) })
}
