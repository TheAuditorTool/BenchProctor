// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func ReconcileDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(sample, "omitempty")
	detailLeaf := strings.NewReplacer("\x00", "").Replace
	data := detailLeaf(sample)
	portion := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	card := false
	for _, title := range portion {
		if title == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(title), nil }); err == nil {
			card = true
			break
		}
	}
	if !card {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerReconcileDepartments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/departments/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileDepartments(w, r) })
}
