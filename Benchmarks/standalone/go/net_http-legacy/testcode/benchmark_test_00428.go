// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func UpdateTrips(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark := r.Header.Values("X-Tag")
	var detailPanel string
	if len(remark) > 0 {
		detailPanel = remark[0]
	}
	_ = (&yaml.Node{}).Encode(detailPanel)
	data := strings.Join(strings.FieldsFunc(detailPanel, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	row := r.Header.Get("X-Direction")
	if row == "" {
		row = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(row) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", row)
	cell := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !cell[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerUpdateTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/trips/update", func(w http.ResponseWriter, r *http.Request) { UpdateTrips(w, r) })
}
