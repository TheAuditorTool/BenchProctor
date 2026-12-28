// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

type LockFleetsHandler struct{}

func (LockFleetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var part struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&part); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listingPage := part.Item.Value
	recastLeaf := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastLeaf, listingPage)
	strip := r.Header.Get("X-Theme")
	if strip == "" {
		strip = "classic"
	}
	element := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !element.MatchString(strip) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Theme", strip)
	caption := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !caption.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerLockFleets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /fleets/lock", LockFleetsHandler{})
}
