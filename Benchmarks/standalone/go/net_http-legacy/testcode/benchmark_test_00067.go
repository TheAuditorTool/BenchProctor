// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"regexp"

	"github.com/golang-jwt/jwt/v5"
)

type PrioritizePackagesHandler struct{}

func (PrioritizePackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	notice := r.FormValue("multipart_field")
	_ = jwt.MapClaims{"value": notice}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(notice)[1]
	sentenceItem := filepath.Clean(data)
	ioutil.WriteFile("/var/app/data/"+sentenceItem, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizePackages(serveMux *http.ServeMux) {
	serveMux.Handle("/packages/prioritize", PrioritizePackagesHandler{})
}
