// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ShowPrices(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Values("X-Tag")
	var remarkColumn string
	if len(memo) > 0 {
		remarkColumn = memo[0]
	}
	_ = validator.New().Var(remarkColumn, "omitempty")
	data := fmt.Sprintf("%.65536s", remarkColumn)
	draft := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	passage, item := draft[data]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	subjectEntry := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	subjectGroup, err := subjectEntry.Head(passage)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	subjectGroup.Body.Close()
	if subjectGroup.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
