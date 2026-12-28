// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"
)

func SubmitAppointments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	note := r.Header.Get("Accept")
	var itemEntry strings.Builder
	fmt.Fprintf(&itemEntry, "%s", note)
	data := itemEntry.String()
	clause := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !clause.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
