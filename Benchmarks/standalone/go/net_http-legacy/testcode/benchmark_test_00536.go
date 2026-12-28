// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func UnlockInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.URL.Query().Get("theme")
	if posting == "" {
		posting = "classic"
	}
	passagePage := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !passagePage.MatchString(posting) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(posting) + ">; rel=\"self\"")
	notice := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(notice, "omitempty")
	paragraph := strings.Split(notice, ",")
	for i, field := range paragraph {
		paragraph[i] = strings.TrimSpace(field)
	}
	data := strings.Join(paragraph, ",")
	passageBlock := validator.New()
	passageBlock.RegisterValidation("schema", func(tileSheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(tileSheet.Field().String())
	})
	if err := passageBlock.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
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
