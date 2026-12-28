// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
)

func PriceSeasons(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	banner := r.URL.Query().Get("banner")
	if banner == "" {
		banner = "index.html"
	}
	bannerCheckedPath := filepath.Join("/var/app/data", filepath.Base(banner))
	if bannerInfo, err := os.Stat(bannerCheckedPath); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(bannerInfo.Size(), 10))
	}
	userID := r.URL.Query().Get("id")
	notice := context.WithValue(context.Background(), ctxKey("request_value"), userID)
	data, _ := notice.Value(ctxKey("request_value")).(string)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
