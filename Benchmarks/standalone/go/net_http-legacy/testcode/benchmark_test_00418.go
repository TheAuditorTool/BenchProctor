// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
)

func MergeTimesheets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rowStack := string(row)
	data := fmt.Sprintf("%.65536s", rowStack)
	segment := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !segment[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	columnEntry := "/var/app/data/" + data
	content, err := ioutil.ReadFile(columnEntry)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerMergeTimesheets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/timesheets/merge", func(w http.ResponseWriter, r *http.Request) { MergeTimesheets(w, r) })
}
