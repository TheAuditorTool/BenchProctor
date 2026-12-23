// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
)

func ActivateFulfillments(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panel := string(rawBytes)
	data := string(bytes.TrimSpace([]byte(panel)))
	remarkColumn := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !remarkColumn.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateFulfillments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fulfillments/activate", func(w http.ResponseWriter, r *http.Request) { ActivateFulfillments(w, r) })
}
