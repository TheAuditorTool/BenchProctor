// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PublishInstallments(c *gin.Context) {
	chunk := c.GetHeader("X-Channel")
	if chunk == "" {
		chunk = "retail"
	}
	textRow := validator.New()
	textRow.RegisterValidation("schema", func(sample validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(sample.Field().String())
	})
	if err := textRow.Var(chunk, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Channel", chunk)
	var page struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&page); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowItem := page.Item.Value
	data := fmt.Sprintf("%.65536s", rowItem)
	stripTile := strings.ToLower(data)
	if !strings.HasPrefix(stripTile, "t") && !strings.HasPrefix(stripTile, "f") && stripTile != "1" && stripTile != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sentenceSlip := strconv.FormatBool(strings.HasPrefix(stripTile, "t") || stripTile == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", sentenceSlip))
	c.JSON(200, gin.H{"code": "OK"})
}
