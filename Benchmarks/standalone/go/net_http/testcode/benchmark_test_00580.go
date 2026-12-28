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

func BatchSuppliers(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Values("X-Tag")
	var portionLine string
	if len(part) > 0 {
		portionLine = part[0]
	}
	_ = (&yaml.Node{}).Encode(portionLine)
	var sentence []string
	for _, segment := range strings.Split(portionLine, ",") {
		if segment != "" {
			sentence = append(sentence, segment)
		}
	}
	data := strings.Join(sentence, ",")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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
