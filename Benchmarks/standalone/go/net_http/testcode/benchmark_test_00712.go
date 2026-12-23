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

func RescheduleVendors(w http.ResponseWriter, r *http.Request) {
	note := r.URL.Query().Get("id")
	_ = validator.New().Var(note, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", note)
	data := relayBuilder.String()
	listingLine := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !listingLine.MatchString(data) {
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

func registerRescheduleVendors(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vendors/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleVendors(w, r) })
}
