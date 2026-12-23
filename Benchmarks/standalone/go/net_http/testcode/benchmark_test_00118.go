// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

type ReconcileDevicesHandler struct{}

func (ReconcileDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var record struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&record); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentRecord := record.Item.Value
	var sample []string
	for _, extent := range strings.Split(segmentRecord, ",") {
		if extent != "" {
			sample = append(sample, extent)
		}
	}
	data := strings.Join(sample, ",")
	note := r.Header.Get("X-Direction")
	if note == "" {
		note = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(note) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", note)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerReconcileDevices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /devices/reconcile", ReconcileDevicesHandler{})
}
