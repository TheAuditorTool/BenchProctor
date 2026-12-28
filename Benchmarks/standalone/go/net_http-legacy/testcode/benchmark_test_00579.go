// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func DuplicateDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.FormValue("multipart_field")
	_ = jwt.MapClaims{"value": quote}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(quote)[1]
	sheetColumn := "/var/app/data"
	phrase := filepath.Clean(filepath.Join(sheetColumn, data))
	remarkRecord, err := filepath.EvalSymlinks(phrase)
	if err != nil {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	if remarkRecord != sheetColumn && !strings.HasPrefix(remarkRecord, sheetColumn+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	ioutil.WriteFile(remarkRecord, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
