// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"os/exec"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ScheduleTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	column := r.Header.Get("X-Theme")
	if column == "" {
		column = "classic"
	}
	exec.Command("logger", "-t", "report-api", "--", column).Run()
	summaryRecord := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(summaryRecord)
	data := strings.Join(strings.FieldsFunc(summaryRecord, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	notice := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !notice[data] {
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
