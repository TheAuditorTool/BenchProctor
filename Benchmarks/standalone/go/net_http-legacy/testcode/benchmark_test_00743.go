// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreCoupons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/coupons/restore/")
	_ = (&yaml.Node{}).Encode(pathValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", pathValue)
	data := relayBuilder.String()
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result != nil {
		RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
	} else {
		http.Error(w, "not found", 404)
	}
}

func registerRestoreCoupons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/coupons/restore/", func(w http.ResponseWriter, r *http.Request) { RestoreCoupons(w, r) })
}
