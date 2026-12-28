// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"strings"
)

func HoldContracts(w http.ResponseWriter, r *http.Request) {
	var record struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&record); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	textLot := record.Item.Value
	part := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(part, r) {
			return -1
		}
		return r
	}, textLot)
	passageStrip := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !passageStrip[data] {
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
