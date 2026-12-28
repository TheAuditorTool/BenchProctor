// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"gopkg.in/yaml.v3"
)

func DetailPayments(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("X-View")
	if notice == "" {
		notice = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", notice).Run()
	elementSheet, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(elementSheet)
	var data string
	if len(elementSheet) > 0 {
		data = elementSheet
	} else {
		data = "default"
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerDetailPayments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /payments/detail", func(w http.ResponseWriter, r *http.Request) { DetailPayments(w, r) })
}
