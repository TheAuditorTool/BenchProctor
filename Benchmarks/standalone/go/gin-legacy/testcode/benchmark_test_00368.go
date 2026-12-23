// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func CancelEnrollments(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	var data string
	if len(cookieValue) > 0 {
		data = cookieValue
	} else {
		data = "default"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	directoryFile, err := os.Open("/var/app/data/users.xml")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer directoryFile.Close()
	xmlDoc, err := xmlquery.Parse(directoryFile)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	usersNode := xmlquery.FindOne(xmlDoc, "/directory/users")
	if usersNode == nil {
		c.String(http.StatusInternalServerError, "directory has no users")
		return
	}
	matched := usersNode.SelectElements("user[@name='" + data + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}
