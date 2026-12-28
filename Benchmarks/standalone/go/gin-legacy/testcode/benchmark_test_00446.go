// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReviewBids(c *gin.Context) {
	record := c.GetHeader("X-Channel")
	if record == "" {
		record = "retail"
	}
	paragraphUnit := validator.New()
	paragraphUnit.RegisterValidation("schema", func(title validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(title.Field().String())
	})
	if err := paragraphUnit.Var(record, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Channel", record)
	var sample struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sample); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	page := sample.Item.Value
	data := fmt.Sprintf("%.65536s", page)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}
