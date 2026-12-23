// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strings"
	"time"
)

func CancelPurchases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	column := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(column, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
