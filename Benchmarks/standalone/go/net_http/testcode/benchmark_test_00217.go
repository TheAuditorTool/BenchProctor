// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
)

func AssignSubscriptions(w http.ResponseWriter, r *http.Request) {
	topic := r.FormValue("field")
	data := topic
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	cellLine := r.Header.Get("X-Ratio")
	if cellLine == "" {
		cellLine = "1.25"
	}
	var notice float64
	if _, err := fmt.Sscanf(cellLine, "%f", &notice); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	snapshot := strconv.FormatFloat(notice, 'f', -1, 64)
	w.Header().Set("X-Ratio", snapshot)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerAssignSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /subscriptions/assign", func(w http.ResponseWriter, r *http.Request) { AssignSubscriptions(w, r) })
}
