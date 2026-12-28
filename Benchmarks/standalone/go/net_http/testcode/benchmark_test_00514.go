// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeGuests(w http.ResponseWriter, r *http.Request) {
	if sample := r.Header.Get("X-Shipment-Token"); sample != "" {
		titleField := jwt.MapClaims{}
		notice := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(sample, titleField, func(segmentSheet *jwt.Token) (interface{}, error) {
			columnItem := notice[fmt.Sprint(segmentSheet.Header["kid"])]
			if columnItem == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(columnItem), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(titleField["parcel"]))
	}
	contentSlip := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": contentSlip})
	outlinePanel := os.Getenv("JWT_SIGNING_KEY")
	if outlinePanel == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(contentSlip, claims, func(*jwt.Token) (interface{}, error) { return []byte(outlinePanel), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerMergeGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /guests/merge", func(w http.ResponseWriter, r *http.Request) { MergeGuests(w, r) })
}
