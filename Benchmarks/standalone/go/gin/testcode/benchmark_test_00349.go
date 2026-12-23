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

func PrioritizeTrips(c *gin.Context) {
	card := c.GetHeader("X-Locale")
	if card == "" {
		card = "en_US"
	}
	phraseGroup := validator.New()
	phraseGroup.RegisterValidation("schema", func(block validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(block.Field().String())
	})
	if err := phraseGroup.Var(card, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(card) + ">; rel=\"self\"")
	entry, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	passage := string(entry)
	_ = (&yaml.Node{}).Encode(passage)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", passage)
	data := relayBuilder.String()
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
