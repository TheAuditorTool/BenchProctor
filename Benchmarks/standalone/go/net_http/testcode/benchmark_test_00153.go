// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReassignMenus(w http.ResponseWriter, r *http.Request) {
	caption := r.FormValue("field")
	_ = validator.New().Var(caption, "omitempty")
	data := fmt.Sprintf("%.65536s", caption)
	headingPiece := validator.New()
	headingPiece.RegisterValidation("schema", func(notice validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(notice.Field().String())
	})
	if err := headingPiece.Var(data, "schema"); err != nil {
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
