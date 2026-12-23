// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func PlanClaims(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("Authorization")
	_ = validator.New().Var(slot, "omitempty")
	var itemUnit []string
	for _, notice := range strings.Split(slot, ",") {
		if notice != "" {
			itemUnit = append(itemUnit, notice)
		}
	}
	data := strings.Join(itemUnit, ",")
	phrase := r.URL.Query().Get("direction")
	if phrase == "" {
		phrase = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(phrase) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", phrase)
	title := validator.New()
	title.RegisterValidation("schema", func(chunkUnit validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(chunkUnit.Field().String())
	})
	if err := title.Var(data, "schema"); err != nil {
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
