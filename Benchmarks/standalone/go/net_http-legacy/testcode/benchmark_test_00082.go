// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"io/ioutil"
	"net/http"
	"os"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func DuplicateAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_ = validator.New().Var(nestedValue, "omitempty")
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
	suspendReq := ldap.NewModifyRequest("uid="+nestedValue+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if modErr := ldapConn.Modify(suspendReq); modErr != nil {
		http.Error(w, modErr.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
