// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

func PinDeliveries(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	text := string(rawBytes)
	var fieldUnit float64
	if _, err := fmt.Sscanf(text, "%f", &fieldUnit); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	column := strconv.FormatFloat(fieldUnit, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", column))
	c.JSON(200, gin.H{"code": "OK"})
}
