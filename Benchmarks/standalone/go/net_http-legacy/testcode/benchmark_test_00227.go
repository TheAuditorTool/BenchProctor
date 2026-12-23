// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func HoldDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Header.Get("X-Locale")
	if extent == "" {
		extent = "en_US"
	}
	textField := validator.New()
	textField.RegisterValidation("schema", func(column validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(column.Field().String())
	})
	if err := textField.Var(extent, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Locale", extent)
	record := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": record}
	data := strings.Join(strings.FieldsFunc(record, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerHoldDeposits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deposits/hold", func(w http.ResponseWriter, r *http.Request) { HoldDeposits(w, r) })
}
