// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func HoldDrivers(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Values("X-Tag")
	var slotPanel string
	if len(segment) > 0 {
		slotPanel = segment[0]
	}
	_ = (&yaml.Node{}).Encode(slotPanel)
	var part []string
	for _, sentence := range strings.Split(slotPanel, ",") {
		if sentence != "" {
			part = append(part, sentence)
		}
	}
	data := strings.Join(part, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
