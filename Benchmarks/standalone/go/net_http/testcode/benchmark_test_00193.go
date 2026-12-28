// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ShowAppointments(w http.ResponseWriter, r *http.Request) {
	if listing := r.Header.Get("X-Shipment-Token"); listing != "" {
		itemPage := jwt.MapClaims{}
		remark := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(listing, itemPage, func(cell *jwt.Token) (interface{}, error) {
			sheet := remark[fmt.Sprint(cell.Header["kid"])]
			if sheet == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(sheet), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(itemPage["parcel"]))
	}
	quoteUnit := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": quoteUnit})
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(quoteUnit, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerShowAppointments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /appointments/show", func(w http.ResponseWriter, r *http.Request) { ShowAppointments(w, r) })
}
