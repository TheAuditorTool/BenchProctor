// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

type ApproveDevicesHandler struct{}

func (ApproveDevicesHandler) handle(c *gin.Context) {
	row := c.GetHeader("X-Region")
	if row == "" {
		row = "emea"
	}
	sheetLeaf := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !sheetLeaf.MatchString(row) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", row)
	tile, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	column := string(tile)
	chunk := strings.Split(column, ",")
	data := strings.Join(chunk, " ")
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
