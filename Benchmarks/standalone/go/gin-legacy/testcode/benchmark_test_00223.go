// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PinTerms(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": acceptValue}
	var data string
	if len(acceptValue) > 0 {
		data = acceptValue
	} else {
		data = "default"
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
