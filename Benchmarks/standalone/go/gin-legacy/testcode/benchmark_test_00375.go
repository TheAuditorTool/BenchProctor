// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PauseLocations(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	detail := reqBody.Item.Value
	_ = jwt.MapClaims{"value": detail}
	data := detail
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	channel := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPauseLocations(r gin.IRouter) {
	r.Group("/locations").POST("/pause", PauseLocations)
}
