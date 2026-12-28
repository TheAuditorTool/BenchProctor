// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyExpenses(c *gin.Context) {
	cell := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": cell})
	segments := strings.Split(cell, ",")
	data := strings.Join(segments, " ")
	topicLot := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + topicLot)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
