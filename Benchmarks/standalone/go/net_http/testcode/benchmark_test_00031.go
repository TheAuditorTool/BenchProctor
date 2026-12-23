// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
)

func EstimateListings(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Origin")
	remarkPart := context.WithValue(context.Background(), ctxKey("request_value"), title)
	data, _ := remarkPart.Value(ctxKey("request_value")).(string)
	paragraph := r.URL.Query().Get("theme")
	if paragraph == "" {
		paragraph = "classic"
	}
	posting := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !posting.MatchString(paragraph) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", paragraph)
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
