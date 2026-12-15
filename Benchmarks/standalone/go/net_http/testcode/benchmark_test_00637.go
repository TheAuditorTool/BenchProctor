// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"
)

func ResumePurchases(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, refererValue)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerResumePurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/resume", func(w http.ResponseWriter, r *http.Request) { ResumePurchases(w, r) })
}
