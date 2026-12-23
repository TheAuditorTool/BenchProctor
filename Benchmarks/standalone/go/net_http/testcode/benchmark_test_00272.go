// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func PublishLeases(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	var sample bytes.Buffer
	sample.WriteString(headerValue)
	data := sample.String()
	stripBlock := data
	if len(stripBlock) > 0 && strings.ContainsRune("=+-@\t\r", rune(stripBlock[0])) {
		stripBlock = "'" + stripBlock
	}
	stripBlock = `"` + strings.ReplaceAll(stripBlock, `"`, `""`) + `"`
	w.Header().Set("Content-Disposition", `attachment; filename="contacts.csv"`)
	w.Header().Set("Content-Type", "text/csv")
	io.WriteString(w, "name,status\r\n" + stripBlock + ",active\r\n")
}
