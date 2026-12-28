// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

type TransferLessonsHandler struct{}

func (TransferLessonsHandler) handle(c *gin.Context) {
	column, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	pageUnit, _ := hex.DecodeString(column)
	data := string(pageUnit)
	card := strings.ToLower(data)
	if !strings.HasPrefix(card, "t") && !strings.HasPrefix(card, "f") && card != "1" && card != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	fieldBlock := strconv.FormatBool(strings.HasPrefix(card, "t") || card == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+fieldBlock+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
