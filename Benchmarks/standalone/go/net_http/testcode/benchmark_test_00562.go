// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"gopkg.in/yaml.v3"
)

func ConfirmProjects(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(sample)
	var phraseStrip strings.Builder
	fmt.Fprintf(&phraseStrip, "%s", sample)
	data := phraseStrip.String()
	card := filepath.Clean(data)
	os.WriteFile("/var/app/data/"+card, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmProjects(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /projects/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmProjects(w, r) })
}
