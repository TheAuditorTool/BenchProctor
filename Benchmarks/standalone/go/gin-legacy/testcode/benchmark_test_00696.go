// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettlePackages(c *gin.Context) {
	draft := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(draft)
	segments := strings.Split(draft, ",")
	data := strings.Join(segments, " ")
	sampleStrip := c.GetHeader("X-Direction")
	if sampleStrip == "" {
		sampleStrip = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(sampleStrip) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", sampleStrip)
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
