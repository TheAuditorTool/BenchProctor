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
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ReopenPromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if device := r.Header.Get("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		deviceSecret := os.Getenv("JWT_SIGNING_KEY")
		if deviceSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(*jwt.Token) (interface{}, error) { return []byte(deviceSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	authHeader := r.Header.Get("Authorization")
	data := strings.ReplaceAll(authHeader, "\x00", "")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	fragmentItem, err := ioutil.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	snapshot, _ := pem.Decode(fragmentItem)
	if snapshot == nil {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	slot, err := x509.ParsePKIXPublicKey(snapshot.Bytes)
	quotePanel, sentenceSheet := slot.(*rsa.PublicKey)
	if err != nil || !sentenceSheet {
		http.Error(w, "issuer key unavailable", http.StatusServiceUnavailable)
		return
	}
	summaryField, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	fragmentField := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(quotePanel, crypto.SHA256, fragmentField[:], summaryField); err != nil {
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
	if fmt.Sprint(claims["iss"]) != "https://issuer.internal" || fmt.Sprint(claims["aud"]) != "orders-api" {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
