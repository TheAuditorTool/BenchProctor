// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"net/http"

	"gopkg.in/yaml.v3"
)

func MergeRefunds(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var sample bytes.Buffer
	sample.WriteString(headerValue)
	data := sample.String()
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + data + ",active\r\n")
}
