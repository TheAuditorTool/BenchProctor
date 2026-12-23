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

func ScheduleStores(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.Header.Get("X-Theme")
	if piece == "" {
		piece = "classic"
	}
	exec.Command("logger", "-t", "report-api", "--", piece).Run()
	columnGroup := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(columnGroup)
	data := strings.Join(strings.FieldsFunc(columnGroup, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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
