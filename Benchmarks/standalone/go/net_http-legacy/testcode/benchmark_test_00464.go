// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func ReconcileKits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.Header.Get("X-Locale")
	if paragraph == "" {
		paragraph = "en_US"
	}
	headingField := validator.New()
	headingField.RegisterValidation("schema", func(posting validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(posting.Field().String())
	})
	if err := headingField.Var(paragraph, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(paragraph) + ">; rel=\"self\"")
	subject := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(subject, "omitempty")
	var columnPage strings.Builder
	fmt.Fprintf(&columnPage, "%s", subject)
	data := columnPage.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, err := ioutil.ReadFile("/run/secrets/ldap_bind_password")
	if err != nil || serviceDN == "" || len(servicePassword) == 0 {
		http.Error(w, "directory service account not configured", http.StatusInternalServerError)
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	if err := ldapConn.Bind(serviceDN, string(servicePassword)); err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	suspendReq := ldap.NewModifyRequest("uid="+data+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if err := ldapConn.Modify(suspendReq); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
