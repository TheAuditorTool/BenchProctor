// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

func RestoreAllocations(w http.ResponseWriter, r *http.Request) {
	draft := r.URL.Query().Get("id")
	_ = validator.New().Var(draft, "omitempty")
	recordLeaf := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(recordLeaf, r) {
			return -1
		}
		return r
	}, draft)
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
