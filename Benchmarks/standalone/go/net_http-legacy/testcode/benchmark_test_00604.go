// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ListItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	strip := r.Header.Get("X-Template")
	if strip == "" {
		strip = "readme.md"
	}
	draftBlock := "/var/app/data"
	title := filepath.Clean(filepath.Join(draftBlock, strip))
	if title != draftBlock && !strings.HasPrefix(title, draftBlock+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if summary, err := os.Stat(title); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(summary.Size(), 10))
	}
	posting := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": posting}
	var snapshotLot strings.Builder
	fmt.Fprintf(&snapshotLot, "%s", posting)
	data := snapshotLot.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
