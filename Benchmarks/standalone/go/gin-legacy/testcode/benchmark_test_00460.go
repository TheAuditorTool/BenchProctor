// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func RescheduleBenefits(c *gin.Context) {
	text := c.GetHeader("X-Campaign")
	if text == "" {
		text = "none"
	}
	passageSlip := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(text, "****")
	log.Printf("request campaign=%s", passageSlip)
	multipartValue := c.PostForm("multipart_field")
	condenseStack := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(condenseStack, multipartValue)
	chunk := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", chunk)
	c.JSON(200, gin.H{"code": "OK"})
}
