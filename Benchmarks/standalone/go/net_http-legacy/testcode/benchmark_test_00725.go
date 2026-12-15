// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/golang-jwt/jwt/v5"
)

func ScheduleExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var data string
	if len(headerValue) > 0 {
		data = headerValue
	} else {
		data = "default"
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerScheduleExpenses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/expenses/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleExpenses(w, r) })
}
