// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

func TallySurveys(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	phrasePanel := field.Value
	segments := strings.Split(phrasePanel, ",")
	data := strings.Join(segments, " ")
	region := r.URL.Query().Get("region")
	if region == "" {
		region = "emea"
	}
	listing := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !listing.MatchString(region) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request region=%s", region)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerTallySurveys(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/surveys/tally", func(w http.ResponseWriter, r *http.Request) { TallySurveys(w, r) })
}
