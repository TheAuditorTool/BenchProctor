// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ResumeReturns(c *gin.Context) {
	fragment := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?order=" + url.QueryEscape(fragment) + ">; rel=\"self\"")
	sectionRecord := c.GetHeader("Authorization")
	piece, _ := hex.DecodeString(sectionRecord)
	data := string(piece)
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumeReturns(r gin.IRouter) {
	r.Group("/returns").POST("/resume", ResumeReturns)
}
