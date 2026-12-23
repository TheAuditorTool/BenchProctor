// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"
	"os/exec"

	"github.com/go-playground/validator/v10"
)

func PinBenefits(w http.ResponseWriter, r *http.Request) {
	sample := r.Header.Get("Authorization")
	_ = validator.New().Var(sample, "omitempty")
	decodedBytes, _ := base64.StdEncoding.DecodeString(sample)
	data := string(decodedBytes)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(output)
}
