// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

type ApproveGrantsHandler struct{}

func (ApproveGrantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	blockPanel := string(block)
	_ = (&yaml.Node{}).Encode(blockPanel)
	strip := context.WithValue(context.Background(), ctxKey("request_value"), blockPanel)
	data, _ := strip.Value(ctxKey("request_value")).(string)
	captionItem := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	quotePage := false
	for _, sectionEntry := range captionItem {
		if sectionEntry == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(sectionEntry), nil }); err == nil {
			quotePage = true
			break
		}
	}
	if !quotePage {
		http.Error(w, "invalid token", http.StatusUnauthorized)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerApproveGrants(serveMux *http.ServeMux) {
	serveMux.Handle("/grants/approve", ApproveGrantsHandler{})
}
