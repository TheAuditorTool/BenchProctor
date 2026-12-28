// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreDevices(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(part)
	data := strings.TrimFunc(part, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sectionPage := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !sectionPage[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	proc, err := os.StartProcess("/bin/echo", []string{"echo", data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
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
