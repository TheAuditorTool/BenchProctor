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

func ReviewGuests(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	posting := reqBody.Item.Value
	data := strings.Join(strings.FieldsFunc(posting, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	extentField := c.GetHeader("X-View")
	if extentField == "" {
		extentField = "summary"
	}
	snapshot := regexp.MustCompile("^[a-zA-Z0-9_.%]+$")
	if !snapshot.MatchString(extentField) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(extentField) + ">; rel=\"self\"")
	scriptCmd := exec.Command("/bin/sh")
	scriptCmd.Stdin = strings.NewReader("du -sh -- " + data + "\n")
	usage, err := scriptCmd.CombinedOutput()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Data(200, "text/plain", usage)
}
