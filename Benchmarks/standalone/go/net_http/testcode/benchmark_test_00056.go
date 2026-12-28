// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func TransferEnrollments(w http.ResponseWriter, r *http.Request) {
	title := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(title)
	data, err := strconv.Unquote(title)
	if err != nil {
		data = title
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}
