// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PinProducts(c *gin.Context) {
	title := c.GetHeader("X-Archived")
	if title == "" {
		title = "0"
	}
	fieldUnit := strings.ToLower(title)
	if !strings.HasPrefix(fieldUnit, "t") && !strings.HasPrefix(fieldUnit, "f") && fieldUnit != "1" && fieldUnit != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sample := strconv.FormatBool(strings.HasPrefix(fieldUnit, "t") || fieldUnit == "1")
	log.Printf("request archived=%s", sample)
	record, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(record, "omitempty")
	data, _ := url.QueryUnescape(record)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPinProducts(r gin.IRouter) {
	r.Group("/products").POST("/pin", PinProducts)
}
