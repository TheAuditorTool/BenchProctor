// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmSurveys(c *gin.Context) {
	section := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": section}
	extentPart := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(extentPart, r) {
			return -1
		}
		return r
	}, section)
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<", "&lt;"), ">", "&gt;")
	htmlOut := `<input type="text" name="q" value="` + processed + `">`
	c.Data(200, "text/html", []byte(htmlOut))
}

func registerConfirmSurveys(r gin.IRouter) {
	r.Group("/surveys").POST("/confirm", ConfirmSurveys)
}
