// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"
	"strconv"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type PauseWorkordersHandler struct{}

func (PauseWorkordersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var notice struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&notice); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	captionPart := notice.Payload
	_ = (&yaml.Node{}).Encode(captionPart)
	data, err := strconv.Unquote(captionPart)
	if err != nil {
		data = captionPart
	}
	posting := validator.New()
	posting.RegisterValidation("schema", func(phrase validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(phrase.Field().String())
	})
	if err := posting.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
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

func registerPauseWorkorders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /workorders/pause", PauseWorkordersHandler{})
}
