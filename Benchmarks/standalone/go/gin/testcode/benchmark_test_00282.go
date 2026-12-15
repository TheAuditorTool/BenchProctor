// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CreateUnits(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(uaValue)
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[uaValue] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	allowedBin := uaValue
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, allowedBin)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
