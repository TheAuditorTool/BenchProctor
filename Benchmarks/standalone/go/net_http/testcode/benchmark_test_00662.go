// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func BatchPackages(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Values("X-Tag")
	var fieldPiece string
	if len(caption) > 0 {
		fieldPiece = caption[0]
	}
	var heading strings.Builder
	fmt.Fprintf(&heading, "%s", fieldPiece)
	data := heading.String()
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
