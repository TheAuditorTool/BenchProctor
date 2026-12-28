// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SummarizeEvents(w http.ResponseWriter, r *http.Request) {
	element := r.FormValue("field")
	_ = validator.New().Var(element, "omitempty")
	data := fmt.Sprintf("%.65536s", element)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
