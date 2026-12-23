// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type NotifyBadgesHandler struct{}

func (NotifyBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	column := r.Header.Get("X-Direction")
	if column == "" {
		column = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(column) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", column)
	entryField := r.Header.Values("X-Tag")
	var excerpt string
	if len(entryField) > 0 {
		excerpt = entryField[0]
	}
	_ = validator.New().Var(excerpt, "omitempty")
	var data string
	if excerpt != "" {
		data = excerpt
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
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

func registerNotifyBadges(serveMux *http.ServeMux) {
	serveMux.Handle("/badges/notify", NotifyBadgesHandler{})
}
