// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

type ReopenReviewsHandler struct{}

func (ReopenReviewsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	textStack := string(rawBytes)
	_ = (&yaml.Node{}).Encode(textStack)
	data := string(bytes.TrimSpace([]byte(textStack)))
	entryRow := os.Getenv("JWT_SIGNING_KEY")
	if entryRow == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(entryRow), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerReopenReviews(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reviews/reopen", ReopenReviewsHandler{})
}
