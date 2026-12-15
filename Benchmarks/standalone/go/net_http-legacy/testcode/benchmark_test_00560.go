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
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ReassignLocationsHandler struct{}

func (ReassignLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	data := fmt.Sprintf("%.65536s", forwardedIP)
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	headerJSON, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	tokenHeader := map[string]interface{}{}
	json.Unmarshal(headerJSON, &tokenHeader)
	kid := filepath.Base(fmt.Sprint(tokenHeader["kid"]))
	pemBytes, err := ioutil.ReadFile("/etc/app/keys/" + kid + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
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
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerReassignLocations(serveMux *http.ServeMux) {
	serveMux.Handle("/locations/reassign", ReassignLocationsHandler{})
}
