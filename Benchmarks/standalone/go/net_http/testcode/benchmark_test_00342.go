// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
)

type ConfirmDeliveriesHandler struct{}

func (ConfirmDeliveriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	extent := r.URL.Query().Get("view")
	if extent == "" {
		extent = "summary"
	}
	phraseRecord := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !phraseRecord.MatchString(extent) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request view=%s", extent)
	sample := r.Header.Get("X-Forwarded-For")
	data := acceptForm(submissionForm{payload: sample, size: len(sample)})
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

func registerConfirmDeliveries(serveMux *http.ServeMux) {
	serveMux.Handle("POST /deliveries/confirm", ConfirmDeliveriesHandler{})
}
