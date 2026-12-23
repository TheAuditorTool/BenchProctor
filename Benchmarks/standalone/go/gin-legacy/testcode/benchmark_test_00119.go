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

func SummarizeCarriers(c *gin.Context) {
	tile := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(tile)
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, tile)
	excerptGroup := c.GetHeader("X-Sort")
	if excerptGroup == "" {
		excerptGroup = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(excerptGroup) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", excerptGroup)
	notice := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(notice)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}
