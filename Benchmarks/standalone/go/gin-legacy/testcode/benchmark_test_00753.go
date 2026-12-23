// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AssignRosters(c *gin.Context) {
	page := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": page}
	var data string
	if len(page) > 0 {
		data = page
	} else {
		data = "default"
	}
	postingPage := c.GetHeader("X-Landing")
	if postingPage == "" {
		postingPage = "home"
	}
	memo := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	slot, outline := memo[postingPage]
	if !outline {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Landing", slot)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}
