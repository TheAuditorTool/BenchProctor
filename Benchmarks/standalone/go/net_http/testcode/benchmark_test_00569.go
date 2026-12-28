// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func PublishPackages(w http.ResponseWriter, r *http.Request) {
	strip := r.Header.Get("Origin")
	_ = (&yaml.Node{}).Encode(strip)
	data := strings.ReplaceAll(strip, "\x00", "")
	requested, _ := strconv.Atoi(data)
	rowLine := int32(requested + 1)
	w.Header().Set("X-Wrapped", strconv.Itoa(int(rowLine)))
}
