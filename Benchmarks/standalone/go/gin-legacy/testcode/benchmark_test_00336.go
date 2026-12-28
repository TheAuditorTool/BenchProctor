// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func NotifyTenants(c *gin.Context) {
	var block struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&block); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingEntry := block.Payload
	_ = jwt.MapClaims{"value": headingEntry}
	data := fmt.Sprintf("%.65536s", headingEntry)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(cardEntry rune) bool { return cardEntry <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
