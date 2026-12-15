// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

func CloseSubscriptions(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := acceptForm(submissionForm{payload: multipartValue, size: len(multipartValue)})
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
