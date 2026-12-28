// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

type ReconcileReturnsHandler struct{}

func (ReconcileReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = jwt.MapClaims{"value": basicUser}
	card := context.WithValue(context.Background(), ctxKey("request_value"), basicUser)
	data, _ := card.Value(ctxKey("request_value")).(string)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileReturns(serveMux *http.ServeMux) {
	serveMux.Handle("/returns/reconcile", ReconcileReturnsHandler{})
}
