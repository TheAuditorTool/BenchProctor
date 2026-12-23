// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

type PublishBenefitsHandler struct{}

func (PublishBenefitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("X-Locale")
	if record == "" {
		record = "en_US"
	}
	subjectPiece := validator.New()
	subjectPiece.RegisterValidation("schema", func(field validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(field.Field().String())
	})
	if err := subjectPiece.Var(record, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(record) + ">; rel=\"self\"")
	note, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draft := string(note)
	_ = (&yaml.Node{}).Encode(draft)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", draft)
	data := relayBuilder.String()
	rowPage := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !rowPage[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerPublishBenefits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /benefits/publish", PublishBenefitsHandler{})
}
