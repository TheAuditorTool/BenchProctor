// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type NotifyRewardsHandler struct{}

func (NotifyRewardsHandler) handle(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data := fmt.Sprintf("%.65536s", tagHeader)
	fragment := c.DefaultQuery("locale", "en_US")
	sheetBatch := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !sheetBatch.MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", fragment)
	if _, err := DB.Exec("UPDATE users SET bio = $1 WHERE id = 1", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
