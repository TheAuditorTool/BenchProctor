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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type HoldRentalsHandler struct{}

func (HoldRentalsHandler) handle(c *gin.Context) {
	note := c.GetHeader("X-Forwarded-Host")
	_ = validator.New().Var(note, "omitempty")
	var listingTile strings.Builder
	fmt.Fprintf(&listingTile, "%s", note)
	data := listingTile.String()
	passage := c.DefaultQuery("region", "emea")
	summary := validator.New()
	summary.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9_.%]+$").MatchString(portion.Field().String())
	})
	if err := summary.Var(passage, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(passage) + ">; rel=\"self\"")
	remarkBatch := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !remarkBatch.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
