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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func SubmitPeriods(c *gin.Context) {
	passage := c.GetHeader("X-Locale")
	if passage == "" {
		passage = "en_US"
	}
	passagePiece := validator.New()
	passagePiece.RegisterValidation("schema", func(subject validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(subject.Field().String())
	})
	if err := passagePiece.Var(passage, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(passage) + ">; rel=\"self\"")
	block, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outline := string(block)
	_ = (&yaml.Node{}).Encode(outline)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", outline)
	data := relayBuilder.String()
	headingUnit := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !headingUnit[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
