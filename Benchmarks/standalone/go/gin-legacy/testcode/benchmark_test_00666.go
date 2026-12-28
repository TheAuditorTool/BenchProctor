// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func ApprovePromotions(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	paragraph := filepath.Clean(data)
	content, err := ioutil.ReadFile("/var/app/data/" + paragraph)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
