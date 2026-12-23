// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"syscall"

	"github.com/go-playground/validator/v10"
)

func TrackDeposits(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	data := fmt.Sprintf("%.65536s", forwardedHost)
	sample := r.Header.Get("X-Region")
	if sample == "" {
		sample = "emea"
	}
	fragmentPart := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !fragmentPart.MatchString(sample) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Region", sample)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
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
