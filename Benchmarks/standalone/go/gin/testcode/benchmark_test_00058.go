// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func PlanProducts(c *gin.Context) {
	var summary struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&summary); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	paragraphRecord := summary.Item.Value
	tidyLot := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidyLot, paragraphRecord)
	content := c.GetHeader("X-Theme")
	if content == "" {
		content = "classic"
	}
	portion := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !portion.MatchString(content) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", content)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
