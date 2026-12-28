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

func NotifyPrescriptions(w http.ResponseWriter, r *http.Request) {
	listing := r.Header.Get("Referer")
	_, _ = bson.Marshal(bson.M{"value": listing})
	data, _ := url.QueryUnescape(listing)
	contentField := r.URL.Query().Get("theme")
	if contentField == "" {
		contentField = "classic"
	}
	extent := validator.New()
	extent.RegisterValidation("schema", func(sample validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(sample.Field().String())
	})
	if err := extent.Var(contentField, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", contentField)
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
