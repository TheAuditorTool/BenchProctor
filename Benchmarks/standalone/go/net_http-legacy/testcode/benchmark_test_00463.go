// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func AssignAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Values("X-Tag")
	var phraseUnit string
	if len(sheet) > 0 {
		phraseUnit = sheet[0]
	}
	_ = (&yaml.Node{}).Encode(phraseUnit)
	data := strings.Join(strings.FieldsFunc(phraseUnit, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	cell := r.Header.Get("X-Direction")
	if cell == "" {
		cell = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cell) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", cell)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
