// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io/ioutil"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func PinCarriers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sentenceBatch := string(outline)
	_ = (&yaml.Node{}).Encode(sentenceBatch)
	snapshot := context.WithValue(context.Background(), ctxKey("request_value"), sentenceBatch)
	data, _ := snapshot.Value(ctxKey("request_value")).(string)
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerPinCarriers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/carriers/pin", func(w http.ResponseWriter, r *http.Request) { PinCarriers(w, r) })
}
