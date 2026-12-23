// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ScheduleAssets(c *gin.Context) {
	clause := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(clause)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, clause)
	contentPiece := c.GetHeader("X-Sort")
	if contentPiece == "" {
		contentPiece = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(contentPiece) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", contentPiece)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	field := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(field)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
