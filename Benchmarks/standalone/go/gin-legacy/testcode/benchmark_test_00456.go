// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ExtendDeposits(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	strip := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !strip.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	content, err := ioutil.ReadFile("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
