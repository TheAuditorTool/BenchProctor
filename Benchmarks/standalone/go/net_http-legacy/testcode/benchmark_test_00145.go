// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"gopkg.in/yaml.v3"
)

func LockVisits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	title := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(title)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(title)[1]
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
