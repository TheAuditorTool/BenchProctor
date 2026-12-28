// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DetailArticles(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	banner := r.Header.Get("X-Banner")
	if banner == "" {
		banner = "index.html"
	}
	row := "/var/app/data"
	columnPage := filepath.Clean(filepath.Join(row, banner))
	bannerCheckedPath, err := filepath.EvalSymlinks(columnPage)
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
	quote := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": quote}
	passageBatch := context.WithValue(context.Background(), ctxKey("request_value"), quote)
	data, _ := passageBatch.Value(ctxKey("request_value")).(string)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	os.Remove("/var/app/data/" + data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
