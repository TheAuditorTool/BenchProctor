// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"syscall"

	"github.com/golang-jwt/jwt/v5"
)

type ActivateAccountsHandler struct{}

func (ActivateAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	piece := reqBody.Payload
	_ = jwt.MapClaims{"value": piece}
	rowSlip := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(rowSlip, r) {
			return -1
		}
		return r
	}, piece)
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

func registerActivateAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("/accounts/activate", ActivateAccountsHandler{})
}
