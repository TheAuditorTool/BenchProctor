// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ExtendProposals(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segment := reqBody.Item.Value
	var pageBatch []string
	for _, block := range strings.Split(segment, ",") {
		if block != "" {
			pageBatch = append(pageBatch, block)
		}
	}
	data := strings.Join(pageBatch, ",")
	passage := c.GetHeader("X-Direction")
	if passage == "" {
		passage = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passage) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", passage)
	entry := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !entry[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader(data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
