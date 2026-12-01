// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func BenchmarkTest00009(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	htmlOut := "<div>" + fieldValue + "</div>"
	w.Write([]byte(htmlOut))
}
