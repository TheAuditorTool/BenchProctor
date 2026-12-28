// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
)

func DuplicateDevices(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	var fields []string
	for _, field := range strings.Split(multipartValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateDevices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /devices/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateDevices(w, r) })
}
