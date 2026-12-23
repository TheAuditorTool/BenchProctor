// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ArchiveLessons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.FormValue("field")
	_ = validator.New().Var(strip, "omitempty")
	preset := r.Header.Get("X-Preset")
	if preset == "" {
		preset = "config.json"
	}
	sheetPiece := "/var/app/data"
	posting := filepath.Clean(filepath.Join(sheetPiece, preset))
	presetCheckedPath, err := filepath.EvalSymlinks(posting)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if presetCheckedPath != sheetPiece && !strings.HasPrefix(presetCheckedPath, sheetPiece+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if presetInfo, err := os.Stat(presetCheckedPath); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(presetInfo.Size(), 10))
	}
	reportFile, err := os.Open("/var/app/data/" + strip)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
