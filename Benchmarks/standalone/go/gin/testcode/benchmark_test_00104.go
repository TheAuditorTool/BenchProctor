// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00104(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	allowedBins := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !allowedBins[uaValue] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	allowedBin := uaValue
	cmd := exec.Command("echo", allowedBin)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
