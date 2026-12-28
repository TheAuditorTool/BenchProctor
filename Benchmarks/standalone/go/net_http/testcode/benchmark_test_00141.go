// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
)

type UnlockProjectsHandler struct{}

func (UnlockProjectsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var sample struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&sample)
	notePiece := sample.Variables["input"]
	data := strings.ReplaceAll(notePiece, "\x00", "")
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	isAdmin, err := ldapConn.Compare("uid="+data+",ou=people,dc=example,dc=com", "employeeType", "admin")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("X-Directory-Admin", strconv.FormatBool(isAdmin))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockProjects(serveMux *http.ServeMux) {
	serveMux.Handle("POST /projects/unlock", UnlockProjectsHandler{})
}
