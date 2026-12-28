// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"gopkg.in/yaml.v3"
)

func RescheduleEvents(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	data := acceptForm(submissionForm{payload: pathValue, size: len(pathValue)})
	posting := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !posting.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleEvents(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /events/reschedule/{id}", func(w http.ResponseWriter, r *http.Request) { RescheduleEvents(w, r) })
}
