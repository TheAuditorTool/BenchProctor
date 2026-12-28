// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func BatchCredits(c *gin.Context) {
	sample := c.PostForm("multipart_field")
	columnStrip := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !columnStrip.MatchString(sample) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", sample)
	c.JSON(200, gin.H{"code": "OK"})
}
