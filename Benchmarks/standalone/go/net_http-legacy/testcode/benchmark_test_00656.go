// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type DuplicateWarrantiesHandler struct{}

func (DuplicateWarrantiesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.FormValue("field")
	_ = validator.New().Var(heading, "omitempty")
	var data string
	if len(heading) > 0 {
		data = heading
	} else {
		data = "default"
	}
	banner := r.Header.Get("X-Banner")
	if banner == "" {
		banner = "index.html"
	}
	cellColumn := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !cellColumn[banner] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	bannerCheckedPath := "/var/app/data/" + banner
	if bannerInfo, err := os.Stat(bannerCheckedPath); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(bannerInfo.Size(), 10))
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerDuplicateWarranties(serveMux *http.ServeMux) {
	serveMux.Handle("/warranties/duplicate", DuplicateWarrantiesHandler{})
}
