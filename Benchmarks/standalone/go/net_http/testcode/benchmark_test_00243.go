// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PauseCartsHandler struct{}

func (PauseCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	excerpt := r.FormValue("multipart_field")
	_, _ = bson.Marshal(bson.M{"value": excerpt})
	data, _ := strings.CutPrefix(excerpt, "\ufeff")
	panelField := r.Header.Get("X-Direction")
	if panelField == "" {
		panelField = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(panelField) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?direction=" + url.QueryEscape(panelField) + ">; rel=\"self\"")
	clause := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(clause)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseCarts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /carts/pause", PauseCartsHandler{})
}
