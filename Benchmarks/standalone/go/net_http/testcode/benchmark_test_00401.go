// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

type SplitReviewsHandler struct{}

func (SplitReviewsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	section := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(section)
	data, _ := url.QueryUnescape(section)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitReviews(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reviews/split/{id}", SplitReviewsHandler{})
}
