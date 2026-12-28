// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/microcosm-cc/bluemonday"
)

func TransferDonations(w http.ResponseWriter, r *http.Request) {
	entry := r.PathValue("id")
	layBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layBatch, entry)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}
