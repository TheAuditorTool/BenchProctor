// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ActivateUnits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	columnGroup := r.FormValue("field")
	_ = validator.New().Var(columnGroup, "omitempty")
	data := strings.ReplaceAll(columnGroup, "\x00", "")
	cellPiece := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !cellPiece[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
