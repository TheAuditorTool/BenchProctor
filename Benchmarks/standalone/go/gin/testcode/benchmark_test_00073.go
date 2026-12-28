// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func EstimateSeasons(c *gin.Context) {
	part := c.GetHeader("Authorization")
	data, _ := strings.CutPrefix(part, "\ufeff")
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerEstimateSeasons(r gin.IRouter) {
	r.Group("/seasons").POST("/estimate", EstimateSeasons)
}
