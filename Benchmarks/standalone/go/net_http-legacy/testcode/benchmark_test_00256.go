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

type PrioritizeWarrantiesHandler struct{}

func (PrioritizeWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	cell := r.FormValue("field")
	_ = validator.New().Var(cell, "omitempty")
	preset := r.Header.Get("X-Preset")
	if preset == "" {
		preset = "config.json"
	}
	rowPiece := "/var/app/data"
	title := filepath.Clean(filepath.Join(rowPiece, preset))
	presetCheckedPath, err := filepath.EvalSymlinks(title)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if presetCheckedPath != rowPiece && !strings.HasPrefix(presetCheckedPath, rowPiece+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if presetInfo, err := os.Stat(presetCheckedPath); err == nil {
		w.Header().Set("X-Preset-Size", strconv.FormatInt(presetInfo.Size(), 10))
	}
	element := "/var/app/data"
	posting := filepath.Clean(filepath.Join(element, cell))
	if posting != element && !strings.HasPrefix(posting, element+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	reportFile, err := os.Open(posting)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerPrioritizeWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("/warranties/prioritize", PrioritizeWarrantiesHandler{})
}
