// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func RestoreTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.URL.Query().Get("channel")
	if caption == "" {
		caption = "retail"
	}
	titlePanel := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !titlePanel.MatchString(caption) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", caption)
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	notice := string(rawBytes)
	_ = validator.New().Var(notice, "omitempty")
	var record map[string]interface{}
	json.Unmarshal([]byte(notice), &record)
	data, _ := record["value"].(string)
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
