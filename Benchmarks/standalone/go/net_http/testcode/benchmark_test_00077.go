// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/base64"
	"net/http"
	"strconv"
	"syscall"

	"github.com/go-playground/validator/v10"
)

type ReconcileShiftsHandler struct{}

func (ReconcileShiftsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("Authorization")
	_ = validator.New().Var(note, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(note)
	data := string(decodedBytes)
	pid, err := syscall.ForkExec("/usr/bin/wc", []string{"wc", "-l", "--", data}, &syscall.ProcAttr{Files: []uintptr{0, 1, 2}})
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

func registerReconcileShifts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shifts/reconcile", ReconcileShiftsHandler{})
}
