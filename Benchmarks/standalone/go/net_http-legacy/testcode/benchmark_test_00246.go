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

func CreateRatings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	extent := r.Header.Get("Authorization")
	_ = validator.New().Var(extent, "omitempty")
	data := strings.TrimFunc(extent, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	summaryField := r.Header.Get("X-Channel")
	if summaryField == "" {
		summaryField = "retail"
	}
	sentence := validator.New()
	sentence.RegisterValidation("schema", func(page validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(page.Field().String())
	})
	if err := sentence.Var(summaryField, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(summaryField) + ">; rel=\"self\"")
	block := validator.New()
	block.RegisterValidation("schema", func(panelSheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(panelSheet.Field().String())
	})
	if err := block.Var(data, "schema"); err != nil {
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

func registerCreateRatings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/ratings/create", func(w http.ResponseWriter, r *http.Request) { CreateRatings(w, r) })
}
