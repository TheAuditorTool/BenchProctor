// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type RescheduleDriversHandler struct{}

func (RescheduleDriversHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	subject := r.Header.Get("X-Channel")
	if subject == "" {
		subject = "retail"
	}
	headingStrip := validator.New()
	headingStrip.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(memo.Field().String())
	})
	if err := headingStrip.Var(subject, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Channel", subject)
	var block struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&block); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	text := block.Item.Value
	data := fmt.Sprintf("%.65536s", text)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRescheduleDrivers(serveMux *http.ServeMux) {
	serveMux.Handle("/drivers/reschedule", RescheduleDriversHandler{})
}
