// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"math"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func PublishTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(heading)
	var sectionLine bytes.Buffer
	sectionLine.WriteString(heading)
	data := sectionLine.String()
	var sheet int
	if _, err := fmt.Sscanf(data, "%d", &sheet); err != nil {
		http.Error(w, "invalid integer", http.StatusBadRequest)
		return
	}
	if sheet < 0 {
		sheet = 0
	} else if sheet > 2147483647 {
		sheet = 2147483647
	}
	elementPanel := strconv.Itoa(sheet)
	requested, err := strconv.Atoi(elementPanel)
	if err != nil || requested < 0 || requested >= math.MaxInt32 {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	recordGroup := int32(requested + 1)
	w.Header().Set("X-Alloc-Size", strconv.Itoa(int(recordGroup)))
}
