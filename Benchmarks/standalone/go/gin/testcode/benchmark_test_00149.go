// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CloseGuestsHandler struct{}

func (CloseGuestsHandler) handle(c *gin.Context) {
	detail := c.DefaultQuery("zoom", "1.5")
	var panelPage float64
	if _, err := fmt.Sscanf(detail, "%f", &panelPage); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	paragraph := strconv.FormatFloat(panelPage, 'f', -1, 64)
	c.Header("X-Zoom", paragraph)
	record := c.Request.Host
	_ = (&yaml.Node{}).Encode(record)
	data := record
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionID, err := c.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionID)
	}
}
