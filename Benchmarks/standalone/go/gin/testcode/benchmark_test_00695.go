// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PriceSubscriptions(c *gin.Context) {
	paragraphPart := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(paragraphPart)
	var data string
	if len(paragraphPart) > 0 {
		data = paragraphPart
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	content, err := os.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
