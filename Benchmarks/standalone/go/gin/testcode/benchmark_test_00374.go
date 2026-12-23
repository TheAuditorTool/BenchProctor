// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SettleAccounts(c *gin.Context) {
	paragraph := c.DefaultQuery("zoom", "1.5")
	var summaryPanel float64
	if _, err := fmt.Sscanf(paragraph, "%f", &summaryPanel); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	sample := strconv.FormatFloat(summaryPanel, 'f', -1, 64)
	c.Header("X-Zoom", sample)
	record := c.Request.Host
	_ = (&yaml.Node{}).Encode(record)
	data := record
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var summary float64
	if _, err := fmt.Sscanf(data, "%f", &summary); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	outlinePiece := strconv.FormatFloat(summary, 'f', -1, 64)
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", outlinePiece, sessionID)
	}
}
