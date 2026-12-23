// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func RescheduleTransfers(w http.ResponseWriter, r *http.Request) {
	record := r.URL.Query().Get("id")
	_ = validator.New().Var(record, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", record)
	data := relayBuilder.String()
	noteCard := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !noteCard.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerRescheduleTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleTransfers(w, r) })
}
