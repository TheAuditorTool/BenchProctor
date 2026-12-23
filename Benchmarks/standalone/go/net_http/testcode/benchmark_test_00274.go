// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
)

type ApproveShipmentsHandler struct{}

func (ApproveShipmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var note struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&note); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outlineUnit := note.Item.Value
	var extent []string
	for _, part := range strings.Split(outlineUnit, ",") {
		if part != "" {
			extent = append(extent, part)
		}
	}
	data := strings.Join(extent, ",")
	extentPage := r.Header.Get("X-Direction")
	if extentPage == "" {
		extentPage = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(extentPage) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Direction", extentPage)
	sample := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !sample[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}

func registerApproveShipments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /shipments/approve", ApproveShipmentsHandler{})
}
