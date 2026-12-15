// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeBatches(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	var data string
	if len(headerValue) > 0 {
		data = headerValue
	} else {
		data = "default"
	}
	cmd := exec.Command("sh", "-c", "echo "+data)
	output, err := cmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", output)
}
