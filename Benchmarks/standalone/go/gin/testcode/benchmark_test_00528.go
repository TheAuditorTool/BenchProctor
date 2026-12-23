// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

func BatchForecasts(c *gin.Context) {
	content := c.GetHeader("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", content)
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/batch", BatchForecasts)
}
