// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func EstimatePartners(w http.ResponseWriter, r *http.Request) {
	extent := r.URL.Query().Get("id")
	_ = validator.New().Var(extent, "omitempty")
	fragmentLot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragmentLot, r) {
			return -1
		}
		return r
	}, extent)
	field := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !field.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
