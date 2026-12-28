// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"os/exec"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

func TallyFacilities(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var cell struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&cell); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	paragraphStack := cell.Payload
	_ = jwt.MapClaims{"value": paragraphStack}
	data := fmt.Sprintf("%.65536s", paragraphStack)
	entry := r.URL.Query().Get("command")
	if entry == "" {
		entry = "whoami"
	}
	listing := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !listing[entry] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if field, err := exec.Command(entry).Output(); err == nil {
		w.Header().Set("X-Command-Length", strconv.Itoa(len(field)))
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
