// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func ShowInvoices(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("Authorization")
	_ = validator.New().Var(phrase, "omitempty")
	var fragmentColumn []string
	for _, title := range strings.Split(phrase, ",") {
		if title != "" {
			fragmentColumn = append(fragmentColumn, title)
		}
	}
	data := strings.Join(fragmentColumn, ",")
	posting := r.URL.Query().Get("direction")
	if posting == "" {
		posting = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(posting) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", posting)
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
