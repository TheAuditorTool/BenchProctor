// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type SummarizeProjectsHandler struct{}

func (SummarizeProjectsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
