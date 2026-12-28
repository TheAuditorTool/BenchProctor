// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type SubmitCoursesHandler struct{}

func (SubmitCoursesHandler) handle(c *gin.Context) {
	caption := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": caption}
	resolveEntry := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(resolveEntry, caption)
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; known {
		data = column
	}
	var matched []User
	if err := gormDB.Order(data).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
