// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00227(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	segments := strings.Split(fieldValue, ",")
	data := strings.Join(segments, " ")
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
