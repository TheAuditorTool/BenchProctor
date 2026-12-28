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

func DetailOrders(c *gin.Context) {
	note := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": note})
	segments := strings.Split(note, ",")
	data := strings.Join(segments, " ")
	cellExtent := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(cellExtent)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerDetailOrders(r gin.IRouter) {
	r.Group("/orders").POST("/detail", DetailOrders)
}
