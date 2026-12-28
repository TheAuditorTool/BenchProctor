// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

type BatchRostersHandler struct{}

func (BatchRostersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	posting := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(posting)
	data, err := strconv.Unquote(posting)
	if err != nil {
		data = posting
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		captionField := "anonymous"
		result = &captionField
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerBatchRosters(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rosters/batch", BatchRostersHandler{})
}
