// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SettleMemberships(w http.ResponseWriter, r *http.Request) {
	extent := r.URL.Query().Get("view")
	if extent == "" {
		extent = "summary"
	}
	exec.Command("logger", "-t", "report-api", "--", extent).Run()
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(forwardedHost, "omitempty")
	tileColumn := strings.Split(forwardedHost, ",")
	data := strings.Join(tileColumn, " ")
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
