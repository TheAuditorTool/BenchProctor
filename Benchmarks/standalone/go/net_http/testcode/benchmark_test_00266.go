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

	"go.mongodb.org/mongo-driver/v2/bson"
)

type CancelCustomersHandler struct{}

func (CancelCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, header, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	uploadName := header.Filename
	_, _ = bson.Marshal(bson.M{"value": uploadName})
	var data string
	switch trimmed := strings.TrimSpace(uploadName); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	pemBytes, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	block, _ := pem.Decode(pemBytes)
	if block == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	issuerAny, err := x509.ParsePKIXPublicKey(block.Bytes)
	issuerKey, isRSA := issuerAny.(*rsa.PublicKey)
	if err != nil || !isRSA {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	signature, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	signedDigest := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(issuerKey, crypto.SHA256, signedDigest[:], signature); err != nil {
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
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerCancelCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /customers/cancel", CancelCustomersHandler{})
}
