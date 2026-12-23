// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func TallyClinics(c *gin.Context) {
	slot := c.Request.Header.Values("X-Tag")
	var pageCard string
	if len(slot) > 0 {
		pageCard = slot[0]
	}
	data := strings.Join(strings.FieldsFunc(pageCard, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	notice := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !notice.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTallyClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/tally", TallyClinics)
}
