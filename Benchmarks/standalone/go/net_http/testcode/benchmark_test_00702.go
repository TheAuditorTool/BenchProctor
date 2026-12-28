// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type ApprovePledgesHandler struct{}

func (ApprovePledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(segment)
	data := strings.ReplaceAll(segment, "\x00", "")
	remarkTile := validator.New()
	remarkTile.RegisterValidation("schema", func(sentence validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sentence.Field().String())
	})
	if err := remarkTile.Var(data, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApprovePledges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pledges/approve", ApprovePledgesHandler{})
}
