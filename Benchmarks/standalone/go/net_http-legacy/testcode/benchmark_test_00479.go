// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type UnlockListingsHandler struct{}

func (UnlockListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	blockPanel := r.FormValue("field")
	_ = validator.New().Var(blockPanel, "omitempty")
	var data string
	if len(blockPanel) > 0 {
		data = blockPanel
	} else {
		data = "default"
	}
	banner := r.Header.Get("X-Banner")
	if banner == "" {
		banner = "index.html"
	}
	entryColumn := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !entryColumn[banner] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	bannerCheckedPath := "/var/app/data/" + banner
	if bannerInfo, err := os.Stat(bannerCheckedPath); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(bannerInfo.Size(), 10))
	}
	passageLeaf := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(passageLeaf)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerUnlockListings(serveMux *http.ServeMux) {
	serveMux.Handle("/listings/unlock", UnlockListingsHandler{})
}
