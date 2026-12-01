// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
)

func BenchmarkTest00025(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[uaValue] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	allowedBin := uaValue
	cmd := exec.Command("echo", allowedBin)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
