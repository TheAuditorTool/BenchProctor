// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"os/exec"
	"strconv"
	"syscall"

	"github.com/go-playground/validator/v10"
)

func EstimateDeliveries(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	var data string
	if len(forwardedHost) > 0 {
		data = forwardedHost
	} else {
		data = "default"
	}
	record := r.URL.Query().Get("command")
	if record == "" {
		record = "whoami"
	}
	memoCard := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !memoCard[record] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if field, err := exec.Command(record).Output(); err == nil {
		w.Header().Set("X-Command-Length", strconv.Itoa(len(field)))
	}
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
