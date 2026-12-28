// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

type ReopenProductsHandler struct{}

func (ReopenProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("Authorization")
	panelRecord := strings.Split(card, ",")
	data := strings.Join(panelRecord, " ")
	excerpt := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !excerpt[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	fragmentLot := "/var/app/data/" + data
	os.WriteFile(fragmentLot, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReopenProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/reopen", ReopenProductsHandler{})
}
