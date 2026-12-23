// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
)

type FinalizeArticlesHandler struct{}

func (FinalizeArticlesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.Header.Get("X-Template")
	if element == "" {
		element = "readme.md"
	}
	cellTile := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !cellTile[element] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	cell := "/var/app/data/" + element
	if summary, err := os.Stat(cell); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(summary.Size(), 10))
	}
	strip := r.Header.Values("X-Tag")
	var phraseBatch string
	if len(strip) > 0 {
		phraseBatch = strip[0]
	}
	data := phraseBatch
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerFinalizeArticles(serveMux *http.ServeMux) {
	serveMux.Handle("/articles/finalize", FinalizeArticlesHandler{})
}
