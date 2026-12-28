// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

func ReviewRewards(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.Header.Get("Accept")
	var sheetColumn []string
	for _, segment := range strings.Split(excerpt, ",") {
		if segment != "" {
			sheetColumn = append(sheetColumn, segment)
		}
	}
	data := strings.Join(sheetColumn, ",")
	sentence := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !sentence.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var cardPage strings.Builder
	cardPage.WriteString(`<article class="card"><h3>`)
	cardPage.WriteString(data)
	cardPage.WriteString("</h3></article>")
	w.Write([]byte(cardPage.String()))
}

func registerReviewRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rewards/review", func(w http.ResponseWriter, r *http.Request) { ReviewRewards(w, r) })
}
