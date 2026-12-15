// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func AssignPrograms(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	hexBytes, _ := hex.DecodeString(authHeader)
	data := string(hexBytes)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
