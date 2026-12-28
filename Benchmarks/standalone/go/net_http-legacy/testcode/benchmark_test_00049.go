// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func NotifyWishlists(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.FormValue("multipart_field")
	_ = jwt.MapClaims{"value": listing}
	data := fmt.Sprintf("%.65536s", listing)
	piecePart := "/var/app/data"
	fieldPart := filepath.Clean(filepath.Join(piecePart, data))
	if fieldPart != piecePart && !strings.HasPrefix(fieldPart, piecePart+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	reportFile, err := os.Open(fieldPart)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}
