// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type SubmitShiftsHandler struct{}

func (SubmitShiftsHandler) handle(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	allowed := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !allowed[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	checkedPath := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, checkedPath); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
