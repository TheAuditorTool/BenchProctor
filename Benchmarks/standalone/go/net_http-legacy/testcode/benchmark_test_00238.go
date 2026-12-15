// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveReturns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	segments := strings.Split(forwardedHost, ",")
	data := strings.Join(segments, " ")
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	allowedBin := data
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(allowedBin + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerReserveReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/returns/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveReturns(w, r) })
}
