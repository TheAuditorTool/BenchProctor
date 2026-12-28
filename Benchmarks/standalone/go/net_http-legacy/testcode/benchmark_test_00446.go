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

func DuplicateLots(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("User-Agent")
	_ = (&yaml.Node{}).Encode(listing)
	segments := strings.Split(listing, ",")
	data := strings.Join(segments, " ")
	draftUnit := r.Header.Get("X-Direction")
	if draftUnit == "" {
		draftUnit = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(draftUnit) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	log.Printf("request direction=%s", draftUnit)
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerDuplicateLots(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lots/duplicate", func(w http.ResponseWriter, r *http.Request) { DuplicateLots(w, r) })
}
