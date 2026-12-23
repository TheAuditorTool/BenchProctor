// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SuspendDrivers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	detail := r.URL.Query().Get("id")
	_ = validator.New().Var(detail, "omitempty")
	segments := strings.Split(detail, ",")
	data := strings.Join(segments, " ")
	phraseLeaf := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !phraseLeaf.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerSuspendDrivers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/drivers/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendDrivers(w, r) })
}
