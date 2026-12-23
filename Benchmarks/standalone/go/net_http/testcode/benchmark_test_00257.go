// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
)

func UnlockDevices(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("Origin")
	stripBlock := context.WithValue(context.Background(), ctxKey("request_value"), title)
	data, _ := stripBlock.Value(ctxKey("request_value")).(string)
	slot := r.URL.Query().Get("theme")
	if slot == "" {
		slot = "classic"
	}
	tile := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !tile.MatchString(slot) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", slot)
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
