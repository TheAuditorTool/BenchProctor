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

type ReschedulePackagesHandler struct{}

func (ReschedulePackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(record)
	data, _ := url.QueryUnescape(record)
	sectionPanel := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !sectionPanel.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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

func registerReschedulePackages(serveMux *http.ServeMux) {
	serveMux.Handle("POST /packages/reschedule/{id}", ReschedulePackagesHandler{})
}
