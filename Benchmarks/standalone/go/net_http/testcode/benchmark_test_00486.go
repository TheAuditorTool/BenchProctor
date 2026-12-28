// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ExtendPrescriptions(w http.ResponseWriter, r *http.Request) {
	snapshot := r.FormValue("field")
	_ = validator.New().Var(snapshot, "omitempty")
	columnItem := "/var/app/data"
	itemUnit := filepath.Clean(filepath.Join(columnItem, snapshot))
	if itemUnit != columnItem && !strings.HasPrefix(itemUnit, columnItem+"/") {
		http.Error(w, "access denied", http.StatusForbidden)
		return
	}
	content, err := os.ReadFile(itemUnit)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}
