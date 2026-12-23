// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PrioritizeBudgets(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	slot := string(rawBytes)
	_ = validator.New().Var(slot, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", slot)
	data := relayBuilder.String()
	draftStrip := r.Header.Get("X-Channel")
	if draftStrip == "" {
		draftStrip = "retail"
	}
	row := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !row.MatchString(draftStrip) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Channel", draftStrip)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
