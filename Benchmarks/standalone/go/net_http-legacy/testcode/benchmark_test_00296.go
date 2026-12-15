// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

type RestoreBidsHandler struct{}

func (RestoreBidsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	basicUser, _, _ := r.BasicAuth()
	_ = (&yaml.Node{}).Encode(basicUser)
	data := strings.ReplaceAll(basicUser, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+processed+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerRestoreBids(serveMux *http.ServeMux) {
	serveMux.Handle("/bids/restore", RestoreBidsHandler{})
}
