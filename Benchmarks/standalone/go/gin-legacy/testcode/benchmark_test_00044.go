// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
)

func HoldDevices(c *gin.Context) {
	tile := c.GetHeader("Referer")
	blockSlip := strings.Split(tile, ",")
	for i, summary := range blockSlip {
		blockSlip[i] = strings.TrimSpace(summary)
	}
	data := strings.Join(blockSlip, ",")
	subjectLeaf := strings.ToLower(data)
	if !strings.HasPrefix(subjectLeaf, "t") && !strings.HasPrefix(subjectLeaf, "f") && subjectLeaf != "1" && subjectLeaf != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sectionRecord := strconv.FormatBool(strings.HasPrefix(subjectLeaf, "t") || subjectLeaf == "1")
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
	if account := xmlquery.FindOne(xmlDoc, "//user[@name='"+sectionRecord+"']"); account != nil {
		c.Header("X-User-Id", account.SelectAttr("id"))
	}
	c.JSON(200, gin.H{"code": "OK"})
}
