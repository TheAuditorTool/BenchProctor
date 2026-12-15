// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type CancelVenuesHandler struct{}

func (CancelVenuesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = validator.New().Var(authHeader, "omitempty")
	data, _ := strings.CutPrefix(authHeader, "\ufeff")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerCancelVenues(serveMux *http.ServeMux) {
	serveMux.Handle("/venues/cancel", CancelVenuesHandler{})
}
