// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"gopkg.in/yaml.v3"
)

func PrioritizeAssets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	strip := string(rawBytes)
	_ = (&yaml.Node{}).Encode(strip)
	var data string
	if len(strip) > 0 {
		data = strip
	} else {
		data = "default"
	}
	preset := r.Header.Get("X-Preset")
	if preset == "" {
		preset = "config.json"
	}
	presetCheckedPath := filepath.Join("/var/app/data", filepath.Base(preset))
	if presetInfo, err := os.Stat(presetCheckedPath); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(presetInfo.Size(), 10))
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
