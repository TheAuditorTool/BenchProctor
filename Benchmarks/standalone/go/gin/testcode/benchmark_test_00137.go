// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ListKits(c *gin.Context) {
	var summary struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&summary); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subjectExtent := summary.Item.Value
	arrangeBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(arrangeBatch, subjectExtent)
	portion := c.GetHeader("X-Theme")
	if portion == "" {
		portion = "classic"
	}
	passage := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !passage.MatchString(portion) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", portion)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}

func registerListKits(r gin.IRouter) {
	r.Group("/kits").POST("/list", ListKits)
}
