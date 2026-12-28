// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SubmitQuotes(w http.ResponseWriter, r *http.Request) {
	if consent := r.Header.Get("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		consentSecret := os.Getenv("JWT_SIGNING_KEY")
		if consentSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(consent, consentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(consentSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := fmt.Sprintf("%.65536s", xmlBody)
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	noteEntry := os.Getenv("JWT_SIGNING_KEY")
	if noteEntry == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	mac := hmac.New(sha256.New, []byte(noteEntry))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if !hmac.Equal(mac.Sum(nil), given) {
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
