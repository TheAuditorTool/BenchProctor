// SPDX-License-Identifier: Apache-2.0
//go:build unix

package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"syscall"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ActivateShifts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := strings.TrimPrefix(r.URL.Path, "/shifts/activate/")
	_ = (&yaml.Node{}).Encode(cell)
	data := strings.ReplaceAll(cell, "\x00", "")
	headingPart := r.Header.Get("X-Theme")
	if headingPart == "" {
		headingPart = "classic"
	}
	detail := validator.New()
	detail.RegisterValidation("schema", func(notice validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(notice.Field().String())
	})
	if err := detail.Var(headingPart, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?theme=" + url.QueryEscape(headingPart) + ">; rel=\"self\"")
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

func registerActivateShifts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/shifts/activate/", func(w http.ResponseWriter, r *http.Request) { ActivateShifts(w, r) })
}
