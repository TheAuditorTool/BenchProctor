// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimatePackages(c *gin.Context) {
	outline := c.GetHeader("X-Ratio")
	if outline == "" {
		outline = "1.25"
	}
	var partBlock float64
	if _, err := fmt.Sscanf(outline, "%f", &partBlock); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	row := strconv.FormatFloat(partBlock, 'f', -1, 64)
	c.Header("X-Ratio", row)
	tile := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(tile, "omitempty")
	column := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(column, r) {
			return -1
		}
		return r
	}, tile)
	var itemSheet float64
	if _, err := fmt.Sscanf(data, "%f", &itemSheet); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	extent := strconv.FormatFloat(itemSheet, 'f', -1, 64)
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+extent+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}
