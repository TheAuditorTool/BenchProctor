// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

type ReconcileDonationsHandler struct{}

func (ReconcileDonationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	card := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(card, "omitempty")
	entryCard := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", card)
	rows, err := DB.Query(entryCard)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileDonations(serveMux *http.ServeMux) {
	serveMux.Handle("POST /donations/reconcile", ReconcileDonationsHandler{})
}
