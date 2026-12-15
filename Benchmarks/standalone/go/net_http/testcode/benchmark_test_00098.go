// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func PlanPlans(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	data := refererValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
