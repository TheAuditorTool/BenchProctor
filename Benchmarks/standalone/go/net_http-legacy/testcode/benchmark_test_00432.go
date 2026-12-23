// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

type NotifyPositionsHandler struct{}

func (NotifyPositionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if consent := r.Header.Get("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		card := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(consent, consentAttributes, func(headingExtent *jwt.Token) (interface{}, error) {
			consentSecret := card[fmt.Sprint(headingExtent.Header["kid"])]
			if consentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(consentSecret), nil
		})
		if err != nil {
			http.Error(w, "invalid token", http.StatusUnauthorized)
			return
		}
		w.Header().Set("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	portion, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sample := string(portion)
	_ = (&yaml.Node{}).Encode(sample)
	extent := strings.Split(sample, ",")
	data := strings.Join(extent, " ")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	snapshotTile := os.Getenv("JWT_SIGNING_KEY")
	if snapshotTile == "" {
		http.Error(w, "token signing is not configured", http.StatusServiceUnavailable)
		return
	}
	mac := hmac.New(sha256.New, []byte(snapshotTile))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerNotifyPositions(serveMux *http.ServeMux) {
	serveMux.Handle("/positions/notify", NotifyPositionsHandler{})
}
