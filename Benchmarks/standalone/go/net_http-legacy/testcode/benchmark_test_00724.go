// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func BatchReservations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.Header.Get("Authorization")
	_ = validator.New().Var(record, "omitempty")
	data := strings.TrimFunc(record, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	chunkGroup := r.Header.Get("X-Channel")
	if chunkGroup == "" {
		chunkGroup = "retail"
	}
	block := validator.New()
	block.RegisterValidation("schema", func(extent validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(extent.Field().String())
	})
	if err := block.Var(chunkGroup, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(chunkGroup) + ">; rel=\"self\"")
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

func registerBatchReservations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/reservations/batch", func(w http.ResponseWriter, r *http.Request) { BatchReservations(w, r) })
}
