// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func EstimateForecasts(c *gin.Context) {
	part := c.GetHeader("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": part})
	data, err := strconv.Unquote(part)
	if err != nil {
		data = part
	}
	portionStrip := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !portionStrip[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	content := "/var/app/data/" + data
	reportFile, err := os.Open(content)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
