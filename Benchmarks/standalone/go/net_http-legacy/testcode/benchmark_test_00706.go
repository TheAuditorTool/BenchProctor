// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/golang-jwt/jwt/v5"
)

func ReviewCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.FormValue("field")
	_ = jwt.MapClaims{"value": excerpt}
	data := strings.Join(strings.FieldsFunc(excerpt, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	draftPanel := r.Header.Get("X-View")
	if draftPanel == "" {
		draftPanel = "summary"
	}
	block := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !block.MatchString(draftPanel) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(draftPanel) + ">; rel=\"self\"")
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

func registerReviewCustomers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/customers/review", func(w http.ResponseWriter, r *http.Request) { ReviewCustomers(w, r) })
}
