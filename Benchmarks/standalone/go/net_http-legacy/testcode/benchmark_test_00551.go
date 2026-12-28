// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func RateDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	subject := strings.TrimPrefix(r.URL.Path, "/drivers/rate/")
	_ = (&yaml.Node{}).Encode(subject)
	data := acceptForm(submissionForm{payload: subject, size: len(subject)})
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/drivers/rate/", func(w http.ResponseWriter, r *http.Request) { RateDrivers(w, r) })
}
