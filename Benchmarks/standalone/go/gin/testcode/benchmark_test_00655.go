// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os/exec"

	"github.com/gin-gonic/gin"
)

func PinTimesheets(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	data, _ := url.QueryUnescape(refererValue)
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
