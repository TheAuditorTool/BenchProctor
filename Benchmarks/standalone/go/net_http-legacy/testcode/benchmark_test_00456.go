// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func SuspendPickups(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(paragraph)
	var paragraphPiece bytes.Buffer
	paragraphPiece.WriteString(paragraph)
	data := paragraphPiece.String()
	caption := validator.New()
	caption.RegisterValidation("schema", func(postingRecord validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(postingRecord.Field().String())
	})
	if err := caption.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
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

func registerSuspendPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/pickups/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendPickups(w, r) })
}
