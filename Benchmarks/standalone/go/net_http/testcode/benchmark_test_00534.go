// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"gopkg.in/yaml.v3"
)

func SuspendItineraries(w http.ResponseWriter, r *http.Request) {
	var slot struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&slot); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sectionUnit := slot.Payload
	_ = (&yaml.Node{}).Encode(sectionUnit)
	data, err := strconv.Unquote(sectionUnit)
	if err != nil {
		data = sectionUnit
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	searchReq := ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, "(uid="+data+")", []string{"cn"}, nil)
	sr, _ := ldapConn.Search(searchReq)
	if sr != nil {
		w.Header().Set("X-LDAP-Count", strconv.Itoa(len(sr.Entries)))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
