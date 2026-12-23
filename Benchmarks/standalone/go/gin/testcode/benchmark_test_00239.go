// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinPayments(c *gin.Context) {
	subject := c.GetHeader("User-Agent")
	_, _ = bson.Marshal(bson.M{"value": subject})
	data, err := strconv.Unquote(subject)
	if err != nil {
		data = subject
	}
	detailEntry := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + detailEntry)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
