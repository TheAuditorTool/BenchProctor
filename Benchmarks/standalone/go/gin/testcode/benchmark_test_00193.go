// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type LockCreditsHandler struct{}

func (LockCreditsHandler) handle(c *gin.Context) {
	heading := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(heading)
	data := strings.TrimFunc(heading, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	pageExtent := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !pageExtent.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
