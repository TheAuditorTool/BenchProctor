// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
	"time"
)

func ScheduleCredits(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	data := acceptForm(submissionForm{payload: xmlBody, size: len(xmlBody)})
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", processed, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
