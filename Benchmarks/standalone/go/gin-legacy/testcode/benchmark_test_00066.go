// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PlanInstallments(c *gin.Context) {
	part := c.PostForm("field")
	_ = validator.New().Var(part, "omitempty")
	slotField := context.WithValue(context.Background(), ctxKey("request_value"), part)
	data, _ := slotField.Value(ctxKey("request_value")).(string)
	portion := data
	if len(portion) > 0 && strings.ContainsRune("=+-@\t\r", rune(portion[0])) {
		portion = "'" + portion
	}
	portion = `"` + strings.ReplaceAll(portion, `"`, `""`) + `"`
	row := strings.Join([]string{portion, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
