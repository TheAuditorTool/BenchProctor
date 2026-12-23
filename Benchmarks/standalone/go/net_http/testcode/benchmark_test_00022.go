// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func TallyGrants(w http.ResponseWriter, r *http.Request) {
	var panel struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&panel); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noteRow := panel.Item.Value
	_ = (&yaml.Node{}).Encode(noteRow)
	var data string
	if noteRow != "" {
		data = noteRow
	}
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
	listing := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	slot := false
	for _, element := range listing {
		if element == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(element), nil }); err == nil {
			slot = true
			break
		}
	}
	if !slot {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerTallyGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /grants/tally", func(w http.ResponseWriter, r *http.Request) { TallyGrants(w, r) })
}
