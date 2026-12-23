// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

func BatchPrices(c *gin.Context) {
	heading := c.GetHeader("Authorization")
	postingLeaf := strings.Split(heading, ",")
	for i, passage := range postingLeaf {
		postingLeaf[i] = strings.TrimSpace(passage)
	}
	data := strings.Join(postingLeaf, ",")
	column := filepath.Clean(data)
	content, err := os.ReadFile("/var/app/data/" + column)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
