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

func FinalizeRosters(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	snapshot, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerptExtent := string(snapshot)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(excerptExtent)[1]
	if consent := r.Header.Get("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		outline := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(consent, consentAttributes, func(block *jwt.Token) (interface{}, error) {
			consentSecret := outline[fmt.Sprint(block.Header["kid"])]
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
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
