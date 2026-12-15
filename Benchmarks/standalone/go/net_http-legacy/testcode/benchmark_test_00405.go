// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"gopkg.in/yaml.v3"
)

func EstimateGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	data := strings.TrimFunc(tagHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerEstimateGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/guests/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateGuests(w, r) })
}
