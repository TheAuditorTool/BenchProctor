// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockDispatches(w http.ResponseWriter, r *http.Request) {
	slot := r.Header.Get("X-Locale")
	if slot == "" {
		slot = "en_US"
	}
	segmentBlock := validator.New()
	segmentBlock.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(portion.Field().String())
	})
	if err := segmentBlock.Var(slot, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(slot) + ">; rel=\"self\"")
	var panel struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&panel)
	row := panel.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": row})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(row)[1]
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
