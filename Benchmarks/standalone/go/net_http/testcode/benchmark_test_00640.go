// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"time"

	"gopkg.in/yaml.v3"
)

func NotifySegments(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	var data string
	if tagHeader != "" {
		data = tagHeader
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerNotifySegments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /segments/notify", func(w http.ResponseWriter, r *http.Request) { NotifySegments(w, r) })
}
