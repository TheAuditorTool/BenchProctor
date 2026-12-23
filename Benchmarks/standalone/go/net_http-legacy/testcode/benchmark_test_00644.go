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

func PlanSeasons(w http.ResponseWriter, r *http.Request) {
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
	card := r.Header.Values("X-Tag")
	var paragraphRow string
	if len(card) > 0 {
		paragraphRow = card[0]
	}
	data, _ := strings.CutPrefix(paragraphRow, "\ufeff")
	cell := "/var/app/data"
	element := filepath.Clean(filepath.Join(cell, data))
	title, err := filepath.EvalSymlinks(element)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if title != cell && !strings.HasPrefix(title, cell+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := ioutil.ReadFile(title)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
