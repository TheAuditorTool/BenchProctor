// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func DetailClaims(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Values("X-Tag")
	var rowLine string
	if len(panel) > 0 {
		rowLine = panel[0]
	}
	_ = validator.New().Var(rowLine, "omitempty")
	var detail []string
	for _, slot := range strings.Split(rowLine, ",") {
		if slot != "" {
			detail = append(detail, slot)
		}
	}
	data := strings.Join(detail, ",")
	processed := html.EscapeString(data)
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", processed)
}
