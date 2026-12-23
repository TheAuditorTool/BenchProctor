// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-ldap/ldap/v3"
)

func ReassignEstimates(w http.ResponseWriter, r *http.Request) {
	phrase := r.Header.Get("X-Forwarded-For")
	data := strings.Join(strings.FieldsFunc(phrase, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, err := os.ReadFile("/run/secrets/ldap_bind_password")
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

func registerReassignEstimates(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /estimates/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignEstimates(w, r) })
}
