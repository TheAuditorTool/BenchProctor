// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ShowKitsHandler struct{}

func (ShowKitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	_, clause, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	subjectCard := clause.Filename
	_ = (&yaml.Node{}).Encode(subjectCard)
	segments := strings.Split(subjectCard, ",")
	data := strings.Join(segments, " ")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowKits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /kits/show", ShowKitsHandler{})
}
