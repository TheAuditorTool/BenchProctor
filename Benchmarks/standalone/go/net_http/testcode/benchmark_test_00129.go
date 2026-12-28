// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strconv"
)

func UnlockAppointments(w http.ResponseWriter, r *http.Request) {
	column := r.URL.Query().Get("utility")
	if column == "" {
		column = "ls"
	}
	entryCard := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !entryCard[column] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if element, err := exec.Command(column).Output(); err == nil {
		w.Header().Set("X-Utility-Length", strconv.Itoa(len(element)))
	}
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	var data string
	if cookieValue != "" {
		data = cookieValue
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
