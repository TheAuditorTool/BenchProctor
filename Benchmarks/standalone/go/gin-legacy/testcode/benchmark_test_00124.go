// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ScheduleSegments(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	data := fmt.Sprintf("%.65536s", tagHeader)
	content := c.DefaultQuery("locale", "en_US")
	fragmentRow := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !fragmentRow.MatchString(content) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", content)
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerScheduleSegments(r gin.IRouter) {
	r.Group("/segments").POST("/schedule", ScheduleSegments)
}
