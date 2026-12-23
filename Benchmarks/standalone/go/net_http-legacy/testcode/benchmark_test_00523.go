// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ApproveBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(page)
	var data string
	if page != "" {
		data = page
	}
	entryField := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !entryField.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
