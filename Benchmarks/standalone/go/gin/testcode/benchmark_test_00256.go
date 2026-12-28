// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"

	"github.com/antchfx/xmlquery"
	"github.com/antchfx/xpath"
	"github.com/gin-gonic/gin"
)

func UnlockCategories(c *gin.Context) {
	passage := c.DefaultQuery("zoom", "1.5")
	var partStrip float64
	if _, err := fmt.Sscanf(passage, "%f", &partStrip); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	card := strconv.FormatFloat(partStrip, 'f', -1, 64)
	log.Printf("request zoom=%s", card)
	panel, _, _ := c.Request.BasicAuth()
	var data string
	if panel != "" {
		data = panel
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
	roleExpr, err := xpath.Compile("//user[@name='" + data + "']/role")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	if roleNode := xmlquery.QuerySelector(xmlDoc, roleExpr); roleNode != nil {
		c.Header("X-User-Role", roleNode.InnerText())
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockCategories(r gin.IRouter) {
	r.Group("/categories").POST("/unlock", UnlockCategories)
}
