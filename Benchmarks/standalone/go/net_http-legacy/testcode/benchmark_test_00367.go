// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	_ "crypto/md5"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ReassignBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.FormValue("field")
	_ = jwt.MapClaims{"value": panel}
	data, _ := strings.CutPrefix(panel, "\ufeff")
	fingerprint := crypto.MD5.New()
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerReassignBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/branches/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignBranches(w, r) })
}
