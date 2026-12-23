// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func AssignPromotions(w http.ResponseWriter, r *http.Request) {
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	tile := validator.New()
	tile.RegisterValidation("schema", func(detailSheet validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(detailSheet.Field().String())
	})
	if err := tile.Var(view, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-View", view)
	uaValue := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": uaValue})
	var slot strings.Builder
	fmt.Fprintf(&slot, "%s", uaValue)
	data := slot.String()
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer ldapConn.Close()
	searchReq := ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, "(uid="+data+")", []string{"cn"}, nil)
	sr, _ := ldapConn.Search(searchReq)
	if sr != nil {
		w.Header().Set("X-LDAP-Count", strconv.Itoa(len(sr.Entries)))
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerAssignPromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /promotions/assign", func(w http.ResponseWriter, r *http.Request) { AssignPromotions(w, r) })
}
