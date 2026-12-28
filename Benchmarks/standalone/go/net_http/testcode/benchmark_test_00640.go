// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type TallyPeriodsHandler struct{}

func (TallyPeriodsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	element := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(element)
	data := strings.TrimFunc(element, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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

func registerTallyPeriods(serveMux *http.ServeMux) {
	serveMux.Handle("POST /periods/tally", TallyPeriodsHandler{})
}
