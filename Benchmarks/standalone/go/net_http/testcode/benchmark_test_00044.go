// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeAddresses(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("X-Locale")
	if topic == "" {
		topic = "en_US"
	}
	topicBatch := validator.New()
	topicBatch.RegisterValidation("schema", func(slot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(slot.Field().String())
	})
	if err := topicBatch.Var(topic, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(topic) + ">; rel=\"self\"")
	var portion struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&portion)
	paragraph := portion.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": paragraph})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(paragraph)[1]
	var pagePiece float64
	if _, err := fmt.Sscanf(data, "%f", &pagePiece); err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	notice := strconv.FormatFloat(pagePiece, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", notice))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeAddresses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /addresses/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeAddresses(w, r) })
}
