// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func ApproveLeads(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	block := r.URL.Query().Get("region")
	if block == "" {
		block = "emea"
	}
	piecePart := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !piecePart.MatchString(block) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(block) + ">; rel=\"self\"")
	sentence := r.Header.Values("X-Tag")
	var record string
	if len(sentence) > 0 {
		record = sentence[0]
	}
	_ = validator.New().Var(record, "omitempty")
	collectPanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(collectPanel, record)
	extent := validator.New()
	extent.RegisterValidation("schema", func(paragraphRow validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(paragraphRow.Field().String())
	})
	if err := extent.Var(data, "schema"); err != nil {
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
