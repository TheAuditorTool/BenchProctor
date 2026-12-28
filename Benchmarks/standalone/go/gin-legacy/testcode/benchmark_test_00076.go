// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type CloseRegistrationsHandler struct{}

func (CloseRegistrationsHandler) handle(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := acceptValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	fieldLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !fieldLeaf.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}
