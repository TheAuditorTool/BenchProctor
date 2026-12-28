// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

func ReopenCourses(w http.ResponseWriter, r *http.Request) {
	piece := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(piece)
	data, _ := url.QueryUnescape(piece)
	var matched []User
	if err := gormDB.Where("name = ?", data).Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
