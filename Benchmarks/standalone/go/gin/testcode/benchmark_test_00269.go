// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ActivateQuotes(c *gin.Context) {
	part := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(part)
	var data string
	if len(part) > 0 {
		data = part
	} else {
		data = "default"
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
