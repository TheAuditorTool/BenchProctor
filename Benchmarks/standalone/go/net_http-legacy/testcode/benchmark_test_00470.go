// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type ListCartsHandler struct{}

func (ListCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var excerpt string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&excerpt)
		w.Header().Set("X-Contract-Name", excerpt)
	}
	portionColumn := r.Header.Get("X-Custom-Header")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", portionColumn).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerListCarts(serveMux *http.ServeMux) {
	serveMux.Handle("/carts/list", ListCartsHandler{})
}
