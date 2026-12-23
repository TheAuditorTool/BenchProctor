// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type ArchiveStoresHandler struct{}

func (ArchiveStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var posting struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&posting)
	elementItem := posting.Variables["input"]
	_ = validator.New().Var(elementItem, "omitempty")
	data, err := strconv.Unquote(elementItem)
	if err != nil {
		data = elementItem
	}
	strip := r.URL.Query().Get("order")
	if strip == "" {
		strip = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(strip) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?order=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	element := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(element)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveStores(serveMux *http.ServeMux) {
	serveMux.Handle("/stores/archive", ArchiveStoresHandler{})
}
