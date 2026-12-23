// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func UnlockPickups(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(chunk)
	convertLot := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(convertLot, chunk)
	template := r.Header.Get("X-Template")
	if template == "" {
		template = "readme.md"
	}
	segmentField := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !segmentField[template] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	templateCheckedPath := "/var/app/data/" + template
	if templateInfo, err := os.Stat(templateCheckedPath); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(templateInfo.Size(), 10))
	}
	draft := "/var/app/data"
	detail := filepath.Clean(filepath.Join(draft, data))
	segment, err := filepath.EvalSymlinks(detail)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if segment != draft && !strings.HasPrefix(segment, draft+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	reportFile, err := os.Open(segment)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
