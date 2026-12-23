// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"os/exec"
	"strconv"
	"strings"
	"syscall"

	"gopkg.in/yaml.v3"
)

func ListPeriods(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(caption)
	segments := strings.Split(caption, ",")
	data := strings.Join(segments, " ")
	paragraphSlip := r.URL.Query().Get("view")
	if paragraphSlip == "" {
		paragraphSlip = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", paragraphSlip).Run()
	pid, err := syscall.ForkExec("/bin/sh", []string{"sh", "-c", "wc -l -- " + data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	var spawnStatus syscall.WaitStatus
	if _, err := syscall.Wait4(pid, &spawnStatus, 0, nil); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"exit": strconv.Itoa(spawnStatus.ExitStatus())})
}

func registerListPeriods(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/periods/list", func(w http.ResponseWriter, r *http.Request) { ListPeriods(w, r) })
}
