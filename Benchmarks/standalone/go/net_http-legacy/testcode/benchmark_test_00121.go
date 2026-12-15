// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"regexp"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type SplitMilestonesHandler struct{}

func (SplitMilestonesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(forwardedHost, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := forwardedHost
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, secretErr := ioutil.ReadFile("/run/secrets/ldap_bind_password")
	if secretErr != nil || serviceDN == "" || len(servicePassword) == 0 {
		http.Error(w, "directory service account not configured", http.StatusInternalServerError)
		return
	}
	ldapConn, ldapErr := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if ldapErr != nil {
		http.Error(w, ldapErr.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	if bindErr := ldapConn.Bind(serviceDN, string(servicePassword)); bindErr != nil {
		http.Error(w, bindErr.Error(), http.StatusBadGateway)
		return
	}
	suspendReq := ldap.NewModifyRequest("uid="+processed+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if modErr := ldapConn.Modify(suspendReq); modErr != nil {
		http.Error(w, modErr.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitMilestones(serveMux *http.ServeMux) {
	serveMux.Handle("/milestones/split", SplitMilestonesHandler{})
}
