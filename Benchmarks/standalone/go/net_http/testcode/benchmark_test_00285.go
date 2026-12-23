// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func NotifyShipments(w http.ResponseWriter, r *http.Request) {
	var text struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&text); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cardPiece := text.Payload
	data := strings.Join(strings.FieldsFunc(cardPiece, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cell := os.Getenv("JWT_SIGNING_KEY")
	if cell == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(cell), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerNotifyShipments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /shipments/notify", func(w http.ResponseWriter, r *http.Request) { NotifyShipments(w, r) })
}
