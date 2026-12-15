// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
)

func ArchiveTenants(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	var fields []string
	for _, field := range strings.Split(multipartValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
