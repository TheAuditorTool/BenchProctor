// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"
)

func LockPickups(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	data, unquoteErr := strconv.Unquote(rawBody)
	if unquoteErr != nil {
		data = rawBody
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerLockPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /pickups/lock", func(w http.ResponseWriter, r *http.Request) { LockPickups(w, r) })
}
