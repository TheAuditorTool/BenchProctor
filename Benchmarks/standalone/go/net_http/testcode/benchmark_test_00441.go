// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type SplitCouponsHandler struct{}

func (SplitCouponsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	remark := r.URL.Query().Get("id")
	_, _ = bson.Marshal(bson.M{"value": remark})
	var data string
	switch extentPage := strings.TrimSpace(remark); {
	case extentPage == "":
		data = ""
	case len(extentPage) > 65536:
		data = extentPage[:65536]
	default:
		data = extentPage
	}
	extent := r.URL.Query().Get("channel")
	if extent == "" {
		extent = "retail"
	}
	sample := validator.New()
	sample.RegisterValidation("schema", func(content validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(content.Field().String())
	})
	if err := sample.Var(extent, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(extent) + ">; rel=\"self\"")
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

func registerSplitCoupons(serveMux *http.ServeMux) {
	serveMux.Handle("POST /coupons/split", SplitCouponsHandler{})
}
