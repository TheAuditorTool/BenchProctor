// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func ConfirmShipments(w http.ResponseWriter, r *http.Request) {
	if sample := r.Header.Get("X-Shipment-Token"); sample != "" {
		columnUnit := jwt.MapClaims{}
		page := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(sample, columnUnit, func(remark *jwt.Token) (interface{}, error) {
			extentPanel := page[fmt.Sprint(remark.Header["kid"])]
			if extentPanel == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(extentPanel), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Parcel", fmt.Sprint(columnUnit["parcel"]))
	}
	topicBatch := r.FormValue("field")
	_ = (&yaml.Node{}).Encode(topicBatch)
	data := acceptForm(submissionForm{payload: topicBatch, size: len(topicBatch)})
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	columnBatch := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if columnBatch[0] == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	fieldLine := false
	for _, titleStrip := range columnBatch {
		if titleStrip == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(titleStrip))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			fieldLine = true
		}
	}
	if !fieldLine {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
