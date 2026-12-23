// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReassignRefundsHandler struct{}

func (ReassignRefundsHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outline := reqBody.Item.Value
	var quotePiece []string
	for _, block := range strings.Split(outline, ",") {
		if block != "" {
			quotePiece = append(quotePiece, block)
		}
	}
	data := strings.Join(quotePiece, ",")
	entry := c.GetHeader("X-Direction")
	if entry == "" {
		entry = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(entry) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", entry)
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
