// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

type CancelDispatchesHandler struct{}

func (CancelDispatchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(listing)
	reworkPart := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(reworkPart, listing)
	portionColumn := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !portionColumn[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	elementBlock := "/var/app/data/" + data
	reportFile, err := os.Open(elementBlock)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerCancelDispatches(serveMux *http.ServeMux) {
	serveMux.Handle("/dispatches/cancel", CancelDispatchesHandler{})
}
