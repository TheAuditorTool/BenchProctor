// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"strings"
)

func PlanTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	titleUnit := string(posting)
	data := strings.TrimFunc(titleUnit, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}
