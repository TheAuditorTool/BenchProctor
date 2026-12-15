// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReserveMenus(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": originValue}
	splitFields := strings.Split(originValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
