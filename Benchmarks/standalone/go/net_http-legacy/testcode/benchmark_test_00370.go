// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type FinalizeDevicesHandler struct{}

func (FinalizeDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Values("X-Tag")
	var textExtent string
	if len(posting) > 0 {
		textExtent = posting[0]
	}
	_ = (&yaml.Node{}).Encode(textExtent)
	var data string
	if len(textExtent) > 0 {
		data = textExtent
	} else {
		data = "default"
	}
	block := validator.New()
	block.RegisterValidation("schema", func(strip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(strip.Field().String())
	})
	if err := block.Var(data, "schema"); err != nil {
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

func registerFinalizeDevices(serveMux *http.ServeMux) {
	serveMux.Handle("/devices/finalize", FinalizeDevicesHandler{})
}
