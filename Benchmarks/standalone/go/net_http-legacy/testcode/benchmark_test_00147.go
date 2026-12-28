// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func PriceTrainings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.FormValue("field")
	var data string
	if paragraph != "" {
		data = paragraph
	}
	if _, err := DB.Exec(fmt.Sprintf(`UPDATE "%s" SET locked = 1 WHERE id = 1`, strings.ReplaceAll(data, `"`, `""`))); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
