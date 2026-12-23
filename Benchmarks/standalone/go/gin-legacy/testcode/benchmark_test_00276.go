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

type PublishRentalsHandler struct{}

func (PublishRentalsHandler) handle(c *gin.Context) {
	tile := c.GetHeader("X-Region")
	if tile == "" {
		tile = "emea"
	}
	pageRow := regexp.MustCompile("^[a-zA-Z0-9 _.%~\\-]+$")
	if !pageRow.MatchString(tile) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", tile)
	extent, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	outline := string(extent)
	chunk := strings.Split(outline, ",")
	data := strings.Join(chunk, " ")
	captionColumn := strings.ToLower(data)
	if !strings.HasPrefix(captionColumn, "t") && !strings.HasPrefix(captionColumn, "f") && captionColumn != "1" && captionColumn != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	row := strconv.FormatBool(strings.HasPrefix(captionColumn, "t") || captionColumn == "1")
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
	matched := usersNode.SelectElements("user[@name='" + row + "']")
	c.Header("X-User-Matches", strconv.Itoa(len(matched)))
	c.JSON(200, gin.H{"code": "OK"})
}
