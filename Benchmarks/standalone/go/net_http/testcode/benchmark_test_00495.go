// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
)

type ExtendArticlesHandler struct{}

func (ExtendArticlesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data, unquoteErr := strconv.Unquote(tagHeader)
	if unquoteErr != nil {
		data = tagHeader
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendArticles(serveMux *http.ServeMux) {
	serveMux.Handle("POST /articles/extend", ExtendArticlesHandler{})
}
