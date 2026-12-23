// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/golang-jwt/jwt/v5"
)

type ConfirmTenantsHandler struct{}

func (ConfirmTenantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	memoStack := string(phrase)
	_ = jwt.MapClaims{"value": memoStack}
	var data string
	if len(memoStack) > 0 {
		data = memoStack
	} else {
		data = "default"
	}
	w.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmTenants(serveMux *http.ServeMux) {
	serveMux.Handle("/tenants/confirm", ConfirmTenantsHandler{})
}
