// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"strings"

	"gopkg.in/yaml.v3"
)

func RescheduleAccounts(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data := fmt.Sprintf("%.65536s", basicUser)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerRescheduleAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /accounts/reschedule", func(w http.ResponseWriter, r *http.Request) { RescheduleAccounts(w, r) })
}
