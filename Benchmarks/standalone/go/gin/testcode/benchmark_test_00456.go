// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func MergeSeasons(c *gin.Context) {
	sample := c.GetHeader("Accept")
	data, err := strconv.Unquote(sample)
	if err != nil {
		data = sample
	}
	tileLine := c.GetHeader("X-Theme")
	if tileLine == "" {
		tileLine = "classic"
	}
	summary := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !summary.MatchString(tileLine) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", tileLine)
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
