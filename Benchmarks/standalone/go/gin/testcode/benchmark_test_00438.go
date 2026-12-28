// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type ActivateBadgesHandler struct{}

func (ActivateBadgesHandler) handle(c *gin.Context) {
	var portion struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&portion); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	noticeUnit := portion.Item.Value
	note := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(note, r) {
			return -1
		}
		return r
	}, noticeUnit)
	pageSheet := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !pageSheet.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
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
