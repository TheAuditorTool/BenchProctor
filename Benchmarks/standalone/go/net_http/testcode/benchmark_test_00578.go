// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReviewInvoices(w http.ResponseWriter, r *http.Request) {
	sentence := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(sentence)
	var captionPart strings.Builder
	fmt.Fprintf(&captionPart, "%s", sentence)
	data := captionPart.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	os.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
