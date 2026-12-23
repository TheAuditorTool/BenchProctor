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

func ReopenTransfers(w http.ResponseWriter, r *http.Request) {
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
	_, element, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	noteCard := element.Filename
	_, _ = bson.Marshal(bson.M{"value": noteCard})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(noteCard)[1]
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerReopenTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenTransfers(w, r) })
}
