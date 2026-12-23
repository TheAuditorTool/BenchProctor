// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

func RestoreDonations(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	data := strings.ReplaceAll(refererValue, "\x00", "")
	field := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !field.MatchString(data) {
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

func registerRestoreDonations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /donations/restore", func(w http.ResponseWriter, r *http.Request) { RestoreDonations(w, r) })
}
