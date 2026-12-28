// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PausePositions(c *gin.Context) {
	element := c.GetHeader("Accept")
	_ = validator.New().Var(element, "omitempty")
	data := strings.ReplaceAll(element, "\x00", "")
	passageColumn := data
	if len(passageColumn) > 0 && strings.ContainsRune("=+-@\t\r", rune(passageColumn[0])) {
		passageColumn = "'" + passageColumn
	}
	passageColumn = `"` + strings.ReplaceAll(passageColumn, `"`, `""`) + `"`
	row := strings.Join([]string{passageColumn, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
