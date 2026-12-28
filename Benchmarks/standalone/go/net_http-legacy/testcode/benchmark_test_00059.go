// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"
)

func DuplicateMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	topic := strings.TrimPrefix(r.URL.Path, "/menus/duplicate/")
	var data string
	switch fieldStack := strings.TrimSpace(topic); {
	case fieldStack == "":
		data = ""
	case len(fieldStack) > 65536:
		data = fieldStack[:65536]
	default:
		data = fieldStack
	}
	sheet := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", sheet)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
