// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"
	"os/exec"
	"time"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00151(c *gin.Context) {
	userID := c.Query("id")
	data, _ := url.QueryUnescape(userID)
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	allowedBin := data
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, allowedBin)
	output, _ := cmd.CombinedOutput()
	c.Data(200, "text/plain", output)
}
