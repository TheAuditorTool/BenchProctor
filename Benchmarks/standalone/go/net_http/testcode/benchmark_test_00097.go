// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os"
	"strconv"
)

func ActivateCampaigns(w http.ResponseWriter, r *http.Request) {
	sample, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	sampleBatch := sample.Value
	decodedBytes, _ := base64.StdEncoding.DecodeString(sampleBatch)
	data := string(decodedBytes)
	proc, err := os.StartProcess("/bin/echo", []string{"echo", data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	procState, err := proc.Wait()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"exit": strconv.Itoa(procState.ExitCode())})
}

func registerActivateCampaigns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /campaigns/activate", func(w http.ResponseWriter, r *http.Request) { ActivateCampaigns(w, r) })
}
