// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

func ReschedulePayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	slot, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	textBlock := string(slot)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(textBlock)[1]
	if consent := r.Header.Get("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		textField := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(consent, consentAttributes, func(partStack *jwt.Token) (interface{}, error) {
			consentSecret := textField[fmt.Sprint(partStack.Header["kid"])]
			if consentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(consentSecret), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	panelItem := os.Getenv("JWT_SIGNING_KEY")
	if panelItem == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(panelItem), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
