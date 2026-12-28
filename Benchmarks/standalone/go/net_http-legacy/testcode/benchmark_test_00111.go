// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strings"

	"gopkg.in/yaml.v3"
)

func UpdateTrainings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	segment := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(segment)
	assembleGroup := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(assembleGroup, segment)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerUpdateTrainings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/trainings/update", func(w http.ResponseWriter, r *http.Request) { UpdateTrainings(w, r) })
}
