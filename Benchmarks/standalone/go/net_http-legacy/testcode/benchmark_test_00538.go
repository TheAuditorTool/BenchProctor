// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"gopkg.in/yaml.v3"
)

func ExtendCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(cell)
	segments := strings.Split(cell, ",")
	data := strings.Join(segments, " ")
	quotePage := r.Header.Get("X-Direction")
	if quotePage == "" {
		quotePage = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(quotePage) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", quotePage)
	entry := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !entry[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}
