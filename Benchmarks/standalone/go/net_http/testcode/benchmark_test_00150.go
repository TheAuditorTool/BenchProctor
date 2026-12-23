// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os/exec"

	"github.com/go-playground/validator/v10"
)

type RescheduleLotsHandler struct{}

func (RescheduleLotsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	field := r.Header.Get("Authorization")
	_ = validator.New().Var(field, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(field)
	data := string(decodedBytes)
	cmd := exec.Command("echo", data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}

func registerRescheduleLots(serveMux *http.ServeMux) {
	serveMux.Handle("POST /lots/reschedule", RescheduleLotsHandler{})
}
