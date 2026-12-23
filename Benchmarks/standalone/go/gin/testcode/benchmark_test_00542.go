// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReassignPickups(c *gin.Context) {
	passage := c.Param("id")
	_ = (&yaml.Node{}).Encode(passage)
	data := acceptForm(submissionForm{payload: passage, size: len(passage)})
	contentPanel := c.GetHeader("X-Direction")
	if contentPanel == "" {
		contentPanel = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(contentPanel) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?direction=" + url.QueryEscape(contentPanel) + ">; rel=\"self\"")
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
