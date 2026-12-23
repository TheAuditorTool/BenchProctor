// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strings"
)

func ResumeDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rawBody := string(rawBytes)
	var cell strings.Builder
	fmt.Fprintf(&cell, "%s", rawBody)
	data := cell.String()
	paragraphCard := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !paragraphCard[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	element := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, element); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
