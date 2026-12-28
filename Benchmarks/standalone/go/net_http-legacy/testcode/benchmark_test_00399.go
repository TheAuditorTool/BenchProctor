// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

func CancelWorkorders(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	remark, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	slotGroup := remark.Value
	segments := strings.Split(slotGroup, ",")
	data := strings.Join(segments, " ")
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	samplePiece := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !samplePiece.MatchString(region) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
