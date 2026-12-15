// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateLeads(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	data, unquoteErr := strconv.Unquote(forwardedHost)
	if unquoteErr != nil {
		data = forwardedHost
	}
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	os.WriteFile(checkedPath, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
