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
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func BatchReceipts(w http.ResponseWriter, r *http.Request) {
	if consent := r.Header.Get("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		consentSecret := os.Getenv("JWT_SIGNING_KEY")
		if consentSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(consent, consentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(consentSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	sample := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(sample)
	data, _ := url.QueryUnescape(sample)
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	subjectCard, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	postingSlip := map[string]any{}
	json.Unmarshal(subjectCard, &postingSlip)
	pageTile := filepath.Base(fmt.Sprint(postingSlip["kid"]))
	sheetRow, err := os.ReadFile("/etc/app/keys/" + pageTile + ".pub")
	if err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	fieldGroup, _ := pem.Decode(sheetRow)
	if fieldGroup == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	draftSheet, err := x509.ParsePKIXPublicKey(fieldGroup.Bytes)
	headingSlip, titleRecord := draftSheet.(*rsa.PublicKey)
	if err != nil || !titleRecord {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	phrasePart, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	columnExtent := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(headingSlip, crypto.SHA256, columnExtent[:], phrasePart); err != nil {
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

func registerBatchReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /receipts/batch", func(w http.ResponseWriter, r *http.Request) { BatchReceipts(w, r) })
}
