// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CloseChannels(w http.ResponseWriter, r *http.Request) {
	draft := r.FormValue("field")
	_ = validator.New().Var(draft, "omitempty")
	data := strings.ReplaceAll(draft, "\x00", "")
	detailExtent := r.Header.Get("X-Sort")
	if detailExtent == "" {
		detailExtent = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(detailExtent) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Sort", detailExtent)
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseChannels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /channels/close", func(w http.ResponseWriter, r *http.Request) { CloseChannels(w, r) })
}
