// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ListMemberships(w http.ResponseWriter, r *http.Request) {
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data := strings.ReplaceAll(basicUser, "\x00", "")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
