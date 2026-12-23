// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os/exec"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelPurchases(w http.ResponseWriter, r *http.Request) {
	var draft struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&draft); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	captionField := draft.Payload
	_, _ = bson.Marshal(bson.M{"value": captionField})
	var note []string
	for _, extent := range strings.Split(captionField, ",") {
		if extent != "" {
			note = append(note, extent)
		}
	}
	data := strings.Join(note, ",")
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(usage)
}
