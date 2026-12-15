// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os/exec"

	"github.com/go-playground/validator/v10"
)

func PriceFulfillments(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = validator.New().Var(userID, "omitempty")
	data := fmt.Sprintf("%.65536s", userID)
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	allowedBin := data
	cmd := exec.Command("echo", allowedBin)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
