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

func EstimatePatients(w http.ResponseWriter, r *http.Request) {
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
	notice := reqBody.Item.Value
	data := strings.Join(strings.FieldsFunc(notice, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	listingLot := r.Header.Get("X-View")
	if listingLot == "" {
		listingLot = "summary"
	}
	detail := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !detail.MatchString(listingLot) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?view=" + url.QueryEscape(listingLot) + ">; rel=\"self\"")
	column := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !column[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
