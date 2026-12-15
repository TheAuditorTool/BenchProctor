// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ActivateVouchers(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	data, _ := strings.CutPrefix(uaValue, "\ufeff")
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
