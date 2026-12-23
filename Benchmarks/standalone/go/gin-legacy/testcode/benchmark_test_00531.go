// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os/exec"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeInspections(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memo := reqBody.Item.Value
	data := strings.Join(strings.FieldsFunc(memo, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	textEntry := c.GetHeader("X-View")
	if textEntry == "" {
		textEntry = "summary"
	}
	snapshot := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !snapshot.MatchString(textEntry) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(textEntry) + ">; rel=\"self\"")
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

func registerResumeInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/resume", ResumeInspections)
}
