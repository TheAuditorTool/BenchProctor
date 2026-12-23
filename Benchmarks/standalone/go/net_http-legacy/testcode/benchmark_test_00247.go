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

func CancelAgreements(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		card := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(portionStack *jwt.Token) (interface{}, error) {
			shipmentSecret := card[fmt.Sprint(portionStack.Header["kid"])]
			if shipmentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(shipmentSecret), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	extent := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(extent, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", extent)
	data := relayBuilder.String()
	portion := os.Getenv("JWT_SIGNING_KEY")
	if portion == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(portion), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
