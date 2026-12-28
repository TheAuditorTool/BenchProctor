// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func CloseReceipts(w http.ResponseWriter, r *http.Request) {
	remark := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(remark)
	var cellRow []string
	for _, text := range strings.Split(remark, ",") {
		if text != "" {
			cellRow = append(cellRow, text)
		}
	}
	data := strings.Join(cellRow, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	if section, heading := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; heading {
		data = section
	}
	columnExtent := fmt.Sprintf("SELECT * FROM users ORDER BY %s", data)
	rows, err := DB.Query(columnExtent)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
