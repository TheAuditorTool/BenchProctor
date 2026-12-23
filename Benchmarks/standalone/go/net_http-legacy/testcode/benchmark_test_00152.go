// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ApproveLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var remark []string
	for _, titlePage := range strings.Split(fieldValue, ",") {
		if titlePage != "" {
			remark = append(remark, titlePage)
		}
	}
	data := strings.Join(remark, ",")
	var caption float64
	if _, err := fmt.Sscanf(data, "%f", &caption); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	posting := strconv.FormatFloat(caption, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+posting)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
