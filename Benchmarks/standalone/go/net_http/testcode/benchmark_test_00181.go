// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

func ConfirmWishlists(w http.ResponseWriter, r *http.Request) {
	var column struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&column); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fieldGroup := column.Item.Value
	composeSlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeSlip, fieldGroup)
	element := r.Header.Get("X-Theme")
	if element == "" {
		element = "classic"
	}
	record := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !record.MatchString(element) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", element)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
