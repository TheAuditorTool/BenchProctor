// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func MergeWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(hostValue)[1]
	if contract := r.Header.Get("X-Contract"); contract != "" {
		var snapshot int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), contract).Scan(&snapshot)
		if snapshot == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var captionPanel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&captionPanel)
		w.Header().Set("X-Contract-Name", captionPanel)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
