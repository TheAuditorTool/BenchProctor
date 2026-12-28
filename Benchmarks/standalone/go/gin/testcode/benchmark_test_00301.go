// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"os"
	"regexp"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

type ReserveLessonsHandler struct{}

func (ReserveLessonsHandler) handle(c *gin.Context) {
	entry, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	subjectItem, _ := hex.DecodeString(entry)
	data := string(subjectItem)
	card := regexp.MustCompile("^[a-zA-Z0-9 _.%~'\"/=()\\[\\]\\-]+$")
	if !card.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+data+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
