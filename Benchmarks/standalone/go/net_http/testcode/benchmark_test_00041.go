// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"time"
)

func BenchmarkTest00041(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+fieldValue+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
