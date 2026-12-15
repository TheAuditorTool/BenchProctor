// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
)

type ConfirmCarriersHandler struct{}

func (ConfirmCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmCarriers").Scan(&storedValue)
	data := strings.ReplaceAll(storedValue, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + processed}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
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

func registerConfirmCarriers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /carriers/confirm", ConfirmCarriersHandler{})
	serveMux.Handle("POST /carriers/confirm/draft", StoreConfirmCarriersHandler{})
}

type StoreConfirmCarriersHandler struct{}

func (StoreConfirmCarriersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmCarriers", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
