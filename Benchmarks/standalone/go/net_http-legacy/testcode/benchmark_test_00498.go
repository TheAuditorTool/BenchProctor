// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/golang-jwt/jwt/v5"
)

type RescheduleBranchesHandler struct{}

func (RescheduleBranchesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": field}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, field)
	sectionRow := r.URL.Query().Get("channel")
	if sectionRow == "" {
		sectionRow = "retail"
	}
	row := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !row.MatchString(sectionRow) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", sectionRow)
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

func registerRescheduleBranches(serveMux *http.ServeMux) {
	serveMux.Handle("/branches/reschedule", RescheduleBranchesHandler{})
}
