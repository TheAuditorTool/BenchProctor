// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

func ReopenTransfers(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	var caption strings.Builder
	fmt.Fprintf(&caption, "%s", cookieValue)
	data := caption.String()
	subjectEntry := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !subjectEntry.MatchString(data) {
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
