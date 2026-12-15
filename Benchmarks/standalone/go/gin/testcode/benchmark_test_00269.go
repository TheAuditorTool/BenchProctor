// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TransferPayouts(c *gin.Context) {
	pathValue := c.Param("id")
	_ = validator.New().Var(pathValue, "omitempty")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, pathValue)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
