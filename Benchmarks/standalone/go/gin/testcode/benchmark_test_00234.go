// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReconcileToursHandler struct{}

func (ReconcileToursHandler) handle(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(tagHeader) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := tagHeader
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", processed); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
