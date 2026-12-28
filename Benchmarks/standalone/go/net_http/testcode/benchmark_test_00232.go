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

func ScheduleStores(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(caption, "omitempty")
	var elementPart strings.Builder
	fmt.Fprintf(&elementPart, "%s", caption)
	data := elementPart.String()
	part := r.URL.Query().Get("region")
	if part == "" {
		part = "emea"
	}
	strip := validator.New()
	strip.RegisterValidation("schema", func(postingCard validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(postingCard.Field().String())
	})
	if err := strip.Var(part, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?region=" + url.QueryEscape(part) + ">; rel=\"self\"")
	textTile := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !textTile[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerScheduleStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /stores/schedule", func(w http.ResponseWriter, r *http.Request) { ScheduleStores(w, r) })
}
