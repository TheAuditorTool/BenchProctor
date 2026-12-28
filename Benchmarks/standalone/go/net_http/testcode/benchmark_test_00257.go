// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
)

type FinalizePickupsHandler struct{}

func (FinalizePickupsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(record, "omitempty")
	var headingSlip strings.Builder
	fmt.Fprintf(&headingSlip, "%s", record)
	data := headingSlip.String()
	strip := r.URL.Query().Get("region")
	if strip == "" {
		strip = "emea"
	}
	notice := validator.New()
	notice.RegisterValidation("schema", func(element validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(element.Field().String())
	})
	if err := notice.Var(strip, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(strip) + ">; rel=\"self\"")
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerFinalizePickups(serveMux *http.ServeMux) {
	serveMux.Handle("POST /pickups/finalize", FinalizePickupsHandler{})
}
