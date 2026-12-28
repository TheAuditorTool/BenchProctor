// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReserveSurveysHandler struct{}

func (ReserveSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.Header.Get("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": sentence})
	data := fmt.Sprintf("%.65536s", sentence)
	summaryTile := validator.New()
	summaryTile.RegisterValidation("schema", func(noteRow validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(noteRow.Field().String())
	})
	if err := summaryTile.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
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

func registerReserveSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/reserve", ReserveSurveysHandler{})
}
