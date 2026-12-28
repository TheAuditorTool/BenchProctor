// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

type CreateLocationsHandler struct{}

func (CreateLocationsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	row := context.WithValue(context.Background(), ctxKey("request_value"), userID)
	data, _ := row.Value(ctxKey("request_value")).(string)
	summaryExtent := "/var/app/data"
	notice := filepath.Clean(filepath.Join(summaryExtent, data))
	listingLot, err := filepath.EvalSymlinks(notice)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if listingLot != summaryExtent && !strings.HasPrefix(listingLot, summaryExtent+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	reportFile, err := os.Open(listingLot)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func registerCreateLocations(serveMux *http.ServeMux) {
	serveMux.Handle("/locations/create", CreateLocationsHandler{})
}
