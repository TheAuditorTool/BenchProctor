// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func ReassignInvoices(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(userID)
	signingKeys := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	verified := false
	for _, signingKey := range signingKeys {
		if signingKey == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(userID, claims, func(*jwt.Token) (interface{}, error) { return []byte(signingKey), nil }); err == nil {
			verified = true
			break
		}
	}
	if !verified {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
