// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func ConfirmInvoices(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	data := authHeader
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
