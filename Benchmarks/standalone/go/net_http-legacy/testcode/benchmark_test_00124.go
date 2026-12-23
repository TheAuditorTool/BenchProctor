// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"strings"
)

func SettleCarriers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	cell := reqBody.Item.Value
	data := strings.Join(strings.FieldsFunc(cell, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	stripEntry := r.Header.Get("X-View")
	if stripEntry == "" {
		stripEntry = "summary"
	}
	column := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !column.MatchString(stripEntry) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(stripEntry) + ">; rel=\"self\"")
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
