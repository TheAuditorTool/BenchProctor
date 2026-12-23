// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CloseRewards(c *gin.Context) {
	portion := c.GetHeader("X-Direction")
	if portion == "" {
		portion = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(portion) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", portion)
	captionStack := c.GetHeader("Origin")
	_ = validator.New().Var(captionStack, "omitempty")
	var phrase []string
	for _, posting := range strings.Split(captionStack, ",") {
		if posting != "" {
			phrase = append(phrase, posting)
		}
	}
	data := strings.Join(phrase, ",")
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
