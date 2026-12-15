// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"
)

func CloseDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/departments/close/")
	data := pathValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	mac := hmac.New(sha256.New, []byte(os.Getenv("DIGEST_KEY")))
	mac.Write([]byte(data))
	hashStr := fmt.Sprintf("%x", mac.Sum(nil))
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
