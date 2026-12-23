// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/golang-jwt/jwt/v5"
)

func LockLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": page}
	var data string
	switch recordGroup := strings.TrimSpace(page); {
	case recordGroup == "":
		data = ""
	case len(recordGroup) > 65536:
		data = recordGroup[:65536]
	default:
		data = recordGroup
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$")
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
	searchReq := ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, "(uid="+data+")", []string{"cn"}, nil)
	sr, _ := ldapConn.Search(searchReq)
	if sr != nil {
		w.Header().Set("X-LDAP-Count", strconv.Itoa(len(sr.Entries)))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockLeases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leases/lock", func(w http.ResponseWriter, r *http.Request) { LockLeases(w, r) })
}
