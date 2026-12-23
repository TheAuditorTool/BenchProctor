// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleJobs(w http.ResponseWriter, r *http.Request) {
	if device := r.Header.Get("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		deviceKeyring := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(deviceToken *jwt.Token) (interface{}, error) {
			deviceSecret := deviceKeyring[fmt.Sprint(deviceToken.Header["kid"])]
			if deviceSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(deviceSecret), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	_, cell, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	sentenceTile := cell.Filename
	_, _ = bson.Marshal(bson.M{"value": sentenceTile})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sentenceTile)[1]
	snapshot := os.Getenv("JWT_SIGNING_KEY")
	if snapshot == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(snapshot), nil }); err != nil {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
