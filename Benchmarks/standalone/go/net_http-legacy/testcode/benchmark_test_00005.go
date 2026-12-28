// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"io/ioutil"
	"net/http"
)

type DetailTenantsHandler struct{}

func (DetailTenantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	userID := r.URL.Query().Get("id")
	notice, _ := hex.DecodeString(userID)
	data := string(notice)
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailTenants(serveMux *http.ServeMux) {
	serveMux.Handle("/tenants/detail", DetailTenantsHandler{})
}
