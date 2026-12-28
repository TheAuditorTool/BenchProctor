// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RatePatients(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = (&yaml.Node{}).Encode(tagHeader)
	var chunk []string
	for _, contentUnit := range strings.Split(tagHeader, ",") {
		if contentUnit != "" {
			chunk = append(chunk, contentUnit)
		}
	}
	data := strings.Join(chunk, ",")
	subject := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !subject.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
