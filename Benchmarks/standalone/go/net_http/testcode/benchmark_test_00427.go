// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SubmitQuotes(w http.ResponseWriter, r *http.Request) {
	var paragraph struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&paragraph)
	elementRecord := paragraph.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": elementRecord})
	topic := validator.New()
	topic.RegisterValidation("schema", func(notice validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(notice.Field().String())
	})
	if err := topic.Var(elementRecord, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", elementRecord))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
