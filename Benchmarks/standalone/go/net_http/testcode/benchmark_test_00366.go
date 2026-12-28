// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/hex"
	"net/http"
	"regexp"
	"strconv"
	"syscall"
)

func DuplicateTenants(w http.ResponseWriter, r *http.Request) {
	caption := r.URL.Query().Get("direction")
	if caption == "" {
		caption = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(caption) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", caption)
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	textSlip, _ := hex.DecodeString(cookieValue)
	data := string(textSlip)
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
