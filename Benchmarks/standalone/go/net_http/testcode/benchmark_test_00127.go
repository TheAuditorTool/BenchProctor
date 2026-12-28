// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestoreInstallments(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": remark})
	data, _ := url.QueryUnescape(remark)
	fieldRow := r.URL.Query().Get("theme")
	if fieldRow == "" {
		fieldRow = "classic"
	}
	sentence := validator.New()
	sentence.RegisterValidation("schema", func(captionExtent validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(captionExtent.Field().String())
	})
	if err := sentence.Var(fieldRow, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", fieldRow)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !validPattern.MatchString(data) {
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

func registerRestoreInstallments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /installments/restore", func(w http.ResponseWriter, r *http.Request) { RestoreInstallments(w, r) })
}
