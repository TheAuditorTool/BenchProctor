// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestorePromotions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(heading)
	data := strings.Join(strings.FieldsFunc(heading, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	fragmentField := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", fragmentField)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}
