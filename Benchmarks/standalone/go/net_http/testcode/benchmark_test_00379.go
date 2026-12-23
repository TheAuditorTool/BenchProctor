// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateGuests(w http.ResponseWriter, r *http.Request) {
	heading := r.FormValue("multipart_field")
	_ = validator.New().Var(heading, "omitempty")
	var topicPanel strings.Builder
	fmt.Fprintf(&topicPanel, "%s", heading)
	data := topicPanel.String()
	extent := data
	if len(extent) > 0 && strings.ContainsRune("=+-@\t\r", rune(extent[0])) {
		extent = "'" + extent
	}
	extent = `"` + strings.ReplaceAll(extent, `"`, `""`) + `"`
	row := strings.Join([]string{extent, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
