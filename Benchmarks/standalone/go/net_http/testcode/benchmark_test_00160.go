// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
)

func BenchmarkTest00160(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	form := submissionForm{payload: userID}
	data := form.payload
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
