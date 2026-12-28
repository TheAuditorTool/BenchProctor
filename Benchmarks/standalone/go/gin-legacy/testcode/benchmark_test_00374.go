// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type PriceCarriersHandler struct{}

func (PriceCarriersHandler) handle(c *gin.Context) {
	sample := c.Query("id")
	_ = jwt.MapClaims{"value": sample}
	data := strings.ReplaceAll(sample, "\x00", "")
	var titleStack float64
	if _, err := fmt.Sscanf(data, "%f", &titleStack); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	fieldPanel := strconv.FormatFloat(titleStack, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", fieldPanel))
	c.JSON(200, gin.H{"code": "OK"})
}
