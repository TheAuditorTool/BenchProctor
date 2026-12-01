// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"
)

func BenchmarkTest00230(w http.ResponseWriter, r *http.Request) {
	multipartValue := r.FormValue("multipart_field")
	capture := func() string { return strings.TrimSpace(multipartValue) }
	data := capture()
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
