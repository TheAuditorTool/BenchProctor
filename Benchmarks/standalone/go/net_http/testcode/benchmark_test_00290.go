// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type PauseBenefitsHandler struct{}

func (PauseBenefitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	var notice []string
	for _, chunkPanel := range strings.Split(tagHeader, ",") {
		if chunkPanel != "" {
			notice = append(notice, chunkPanel)
		}
	}
	data := strings.Join(notice, ",")
	element := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !element.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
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

func registerPauseBenefits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /benefits/pause", PauseBenefitsHandler{})
}
