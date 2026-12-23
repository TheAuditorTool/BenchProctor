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

func ReconcileSuppliers(c *gin.Context) {
	extent := c.GetHeader("X-Ratio")
	if extent == "" {
		extent = "1.25"
	}
	var itemStrip float64
	if _, err := fmt.Sscanf(extent, "%f", &itemStrip); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	clause := strconv.FormatFloat(itemStrip, 'f', -1, 64)
	c.Header("X-Ratio", clause)
	tile := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(tile, "omitempty")
	column := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(column, r) {
			return -1
		}
		return r
	}, tile)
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
