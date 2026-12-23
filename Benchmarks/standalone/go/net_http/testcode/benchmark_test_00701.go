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

func PublishTransfers(w http.ResponseWriter, r *http.Request) {
	posting := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(posting, "omitempty")
	var blockSheet []string
	for _, paragraph := range strings.Split(posting, ",") {
		if paragraph != "" {
			blockSheet = append(blockSheet, paragraph)
		}
	}
	data := strings.Join(blockSheet, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	directoryFilter := "(&(objectClass=inetOrgPerson)(mail=" + data + "))"
	pagedResult, err := ldapConn.SearchWithPaging(ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, directoryFilter, []string{"cn", "mail"}, nil), 50)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("X-Directory-Matches", strconv.Itoa(len(pagedResult.Entries)))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPublishTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/publish", func(w http.ResponseWriter, r *http.Request) { PublishTransfers(w, r) })
}
