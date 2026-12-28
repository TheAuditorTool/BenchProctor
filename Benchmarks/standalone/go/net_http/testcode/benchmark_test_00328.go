// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type TrackAccountsHandler struct{}

func (TrackAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(pathValue)
	remark := r.URL.Query().Get("region")
	if remark == "" {
		remark = "emea"
	}
	rowLine := validator.New()
	rowLine.RegisterValidation("schema", func(fragment validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(fragment.Field().String())
	})
	if err := rowLine.Var(remark, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Region", remark)
	fmt.Fprintln(os.Stderr, "user action: "+pathValue)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerTrackAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /accounts/track/{id}", TrackAccountsHandler{})
}
