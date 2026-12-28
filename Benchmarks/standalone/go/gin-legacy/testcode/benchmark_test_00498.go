// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io/ioutil"
	"net/http"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

type SettleBookingsHandler struct{}

func (SettleBookingsHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	var tile bytes.Buffer
	tile.WriteString(acceptValue)
	data := tile.String()
	detailSlip := "/var/app/data"
	fragmentGroup := filepath.Clean(filepath.Join(detailSlip, data))
	if fragmentGroup != detailSlip && !strings.HasPrefix(fragmentGroup, detailSlip+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	ioutil.WriteFile(fragmentGroup, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
