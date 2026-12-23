// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"gopkg.in/yaml.v3"
)

type HoldTransfersHandler struct{}

func (HoldTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	extent := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(extent)
	data, _ := url.QueryUnescape(extent)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	procState, err := proc.Wait()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"exit": strconv.Itoa(procState.ExitCode())})
}

func registerHoldTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/hold/{id}", HoldTransfersHandler{})
}
