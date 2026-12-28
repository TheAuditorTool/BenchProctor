// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/go-playground/validator/v10"
)

func RestoreOrders(w http.ResponseWriter, r *http.Request) {
	summary := r.FormValue("field")
	_ = validator.New().Var(summary, "omitempty")
	content, err := os.ReadFile("/var/app/data/" + summary)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
