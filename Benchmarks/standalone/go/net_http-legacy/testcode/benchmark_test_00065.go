// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"regexp"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type ActivateTripsHandler struct{}

func (ActivateTripsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var entry struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&entry); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	noteSlip := entry.Payload
	_ = jwt.MapClaims{"value": noteSlip}
	data := fmt.Sprintf("%.65536s", noteSlip)
	remark := r.URL.Query().Get("command")
	if remark == "" {
		remark = "whoami"
	}
	row := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !row[remark] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if pieceStrip, err := exec.Command(remark).Output(); err == nil {
		w.Header().Set("X-Command-Length", strconv.Itoa(len(pieceStrip)))
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	proc, err := os.StartProcess("/bin/sh", []string{"sh", "-c", "echo " + data}, &os.ProcAttr{Files: []*os.File{nil, os.Stdout, os.Stderr}})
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

func registerActivateTrips(serveMux *http.ServeMux) {
	serveMux.Handle("/trips/activate", ActivateTripsHandler{})
}
