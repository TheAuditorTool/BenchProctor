// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func RatePortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(title, "omitempty")
	passageUnit := strings.NewReplacer("\x00", "").Replace
	data := passageUnit(title)
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerRatePortfolios(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/portfolios/rate", func(w http.ResponseWriter, r *http.Request) { RatePortfolios(w, r) })
}
