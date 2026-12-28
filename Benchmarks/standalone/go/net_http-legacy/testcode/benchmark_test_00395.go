// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func PauseFleets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	banner := r.Header.Get("X-Banner")
	if banner == "" {
		banner = "index.html"
	}
	row := "/var/app/data"
	blockPage := filepath.Clean(filepath.Join(row, banner))
	bannerCheckedPath, err := filepath.EvalSymlinks(blockPage)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if bannerCheckedPath != row && !strings.HasPrefix(bannerCheckedPath, row+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if bannerInfo, err := os.Stat(bannerCheckedPath); err == nil {
		w.Header().Set("X-Banner-Size", strconv.FormatInt(bannerInfo.Size(), 10))
	}
	listing := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": listing}
	notice := context.WithValue(context.Background(), ctxKey("request_value"), listing)
	data, _ := notice.Value(ctxKey("request_value")).(string)
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseFleets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/fleets/pause", func(w http.ResponseWriter, r *http.Request) { PauseFleets(w, r) })
}
