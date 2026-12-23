// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type PrioritizeSuppliersHandler struct{}

func (PrioritizeSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var slot struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&slot); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	captionStrip := slot.Item.Value
	_ = validator.New().Var(captionStrip, "omitempty")
	data := strings.TrimFunc(captionStrip, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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

func registerPrioritizeSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /suppliers/prioritize", PrioritizeSuppliersHandler{})
}
