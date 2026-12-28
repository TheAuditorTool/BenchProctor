// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func FinalizePayouts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	element := strings.Split(authHeader, ",")
	data := strings.Join(element, " ")
	if shipment := r.Header.Get("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		shipmentSecret := os.Getenv("JWT_SIGNING_KEY")
		if shipmentSecret == "" {
			http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(shipment, shipmentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(shipmentSecret), nil })
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerFinalizePayouts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/payouts/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizePayouts(w, r) })
}
