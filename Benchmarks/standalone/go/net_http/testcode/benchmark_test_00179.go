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

type RateDiscountsHandler struct{}

func (RateDiscountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	note := r.Header.Get("X-Locale")
	if note == "" {
		note = "en_US"
	}
	slotLeaf := validator.New()
	slotLeaf.RegisterValidation("schema", func(part validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(part.Field().String())
	})
	if err := slotLeaf.Var(note, "schema"); err != nil {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?locale=" + url.QueryEscape(note) + ">; rel=\"self\"")
	sample, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	draft := string(sample)
	_ = (&yaml.Node{}).Encode(draft)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", draft)
	data := relayBuilder.String()
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerRateDiscounts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /discounts/rate", RateDiscountsHandler{})
}
