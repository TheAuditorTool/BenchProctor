// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type PublishPackagesHandler struct{}

func (PublishPackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	record := string(rawBytes)
	_ = validator.New().Var(record, "omitempty")
	entryRecord := strings.Split(record, ",")
	for i, strip := range entryRecord {
		entryRecord[i] = strings.TrimSpace(strip)
	}
	data := strings.Join(entryRecord, ",")
	section := validator.New()
	section.RegisterValidation("schema", func(heading validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(heading.Field().String())
	})
	if err := section.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPublishPackages(serveMux *http.ServeMux) {
	serveMux.Handle("/packages/publish", PublishPackagesHandler{})
}
