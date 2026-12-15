// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func RankTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/terms/rank/")
	data := fmt.Sprintf("%.65536s", pathValue)
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}
