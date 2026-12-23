// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type BatchLeasesHandler struct{}

func (BatchLeasesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var remark []string
	for _, rowStack := range strings.Split(fieldValue, ",") {
		if rowStack != "" {
			remark = append(remark, rowStack)
		}
	}
	data := strings.Join(remark, ",")
	posting := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !posting.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchLeases(serveMux *http.ServeMux) {
	serveMux.Handle("/leases/batch", BatchLeasesHandler{})
}
