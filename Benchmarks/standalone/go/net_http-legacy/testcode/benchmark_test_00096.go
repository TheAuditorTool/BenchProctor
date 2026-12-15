// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ApproveWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(refererValue)
	var data string
	if len(refererValue) > 0 {
		data = refererValue
	} else {
		data = "default"
	}
	query := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(query)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveWarehouses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warehouses/approve", func(w http.ResponseWriter, r *http.Request) { ApproveWarehouses(w, r) })
}
