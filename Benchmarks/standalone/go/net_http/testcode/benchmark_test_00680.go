// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/base64"
	"net/http"
	"regexp"
	"strconv"
	"syscall"

	"github.com/go-playground/validator/v10"
)

func UnlockPatients(w http.ResponseWriter, r *http.Request) {
	part := r.Header.Get("Authorization")
	_ = validator.New().Var(part, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(part)
	data := string(decodedBytes)
	textColumn := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !textColumn.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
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
