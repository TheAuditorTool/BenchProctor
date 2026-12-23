// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type ExtendRegistrationsHandler struct{}

func (ExtendRegistrationsHandler) handle(c *gin.Context) {
	excerpt := c.GetHeader("X-Campaign")
	if excerpt == "" {
		excerpt = "none"
	}
	quoteRecord := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(excerpt, "****")
	log.Printf("request campaign=%s", quoteRecord)
	multipartValue := c.PostForm("multipart_field")
	settleLot := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(settleLot, multipartValue)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
