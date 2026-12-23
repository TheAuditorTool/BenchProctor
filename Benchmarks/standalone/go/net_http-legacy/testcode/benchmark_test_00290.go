// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strconv"
)

type SplitInvoicesHandler struct{}

func (SplitInvoicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	section := string(rawBytes)
	var extentEntry float64
	if _, err := fmt.Sscanf(section, "%f", &extentEntry); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	caption := strconv.FormatFloat(extentEntry, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", caption))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSplitInvoices(serveMux *http.ServeMux) {
	serveMux.Handle("/invoices/split", SplitInvoicesHandler{})
}
