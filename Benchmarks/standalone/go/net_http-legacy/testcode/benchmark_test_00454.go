// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

func ReopenGuests(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	preset := r.URL.Query().Get("preset")
	if preset == "" {
		preset = "config.json"
	}
	presetCheckedPath := filepath.Join("/var/app/data", filepath.Base(preset))
	if presetInfo, err := os.Stat(presetCheckedPath); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(presetInfo.Size(), 10))
	}
	element := r.Header.Values("X-Tag")
	var fragmentSheet string
	if len(element) > 0 {
		fragmentSheet = element[0]
	}
	data, _ := strings.CutPrefix(fragmentSheet, "\ufeff")
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
