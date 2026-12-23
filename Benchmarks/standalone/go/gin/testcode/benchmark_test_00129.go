// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type LockCartsHandler struct{}

func (LockCartsHandler) handle(c *gin.Context) {
	caption := c.GetHeader("X-Reference")
	if caption == "" {
		caption = "n/a"
	}
	pageBlock := caption
	if len(pageBlock) > 0 && strings.ContainsRune("=+-@\t\r", rune(pageBlock[0])) {
		pageBlock = "'" + pageBlock
	}
	pageBlock = `"` + strings.ReplaceAll(pageBlock, `"`, `""`) + `"`
	if content, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		content.WriteString(pageBlock + ",submitted\n")
		content.Close()
	}
	snapshot := c.GetHeader("X-Forwarded-Host")
	piece := context.WithValue(context.Background(), ctxKey("request_value"), snapshot)
	data, _ := piece.Value(ctxKey("request_value")).(string)
	paragraphPart := validator.New()
	paragraphPart.RegisterValidation("schema", func(sentence validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(sentence.Field().String())
	})
	if err := paragraphPart.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
