// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type PinBudgetsHandler struct{}

func (PinBudgetsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(forwardedIP)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(forwardedIP)
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(content)
}

func registerPinBudgets(serveMux *http.ServeMux) {
	serveMux.Handle("/budgets/pin", PinBudgetsHandler{})
}
