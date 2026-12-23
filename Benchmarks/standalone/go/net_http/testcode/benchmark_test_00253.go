// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type ReopenInspectionsHandler struct{}

func (ReopenInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	phrase := validator.New()
	phrase.RegisterValidation("schema", func(captionSheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(captionSheet.Field().String())
	})
	if err := phrase.Var(view, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(view) + ">; rel=\"self\"")
	notice := r.Header.Get("Origin")
	data, err := strconv.Unquote(notice)
	if err != nil {
		data = notice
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

func registerReopenInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/reopen", ReopenInspectionsHandler{})
}
