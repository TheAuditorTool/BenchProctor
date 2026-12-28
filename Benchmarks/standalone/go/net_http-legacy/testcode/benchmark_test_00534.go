// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func MergeTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	text := r.Header.Get("X-Channel")
	if text == "" {
		text = "retail"
	}
	extentLine := validator.New()
	extentLine.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(memo.Field().String())
	})
	if err := extentLine.Var(text, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Channel", text)
	var subject struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&subject); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sentenceSheet := subject.Item.Value
	data := fmt.Sprintf("%.65536s", sentenceSheet)
	portionColumn := strings.ToLower(data)
	if !strings.HasPrefix(portionColumn, "t") && !strings.HasPrefix(portionColumn, "f") && portionColumn != "1" && portionColumn != "0" {
		http.Error(w, "invalid boolean", http.StatusBadRequest)
		return
	}
	listingLot := strconv.FormatBool(strings.HasPrefix(portionColumn, "t") || portionColumn == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", listingLot))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
