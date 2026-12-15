// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RankVenues(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	data := refererValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	trustedSettings.Store("partner_callback_host", processed)
	c.JSON(200, gin.H{"code": "OK"})
}
