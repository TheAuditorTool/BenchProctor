// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RateTenants(c *gin.Context) {
	text := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": text}
	segmentSlip := strings.NewReplacer("\x00", "").Replace
	data := segmentSlip(text)
	listingItem := strings.ToLower(data)
	if !strings.HasPrefix(listingItem, "t") && !strings.HasPrefix(listingItem, "f") && listingItem != "1" && listingItem != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	elementStack := strconv.FormatBool(strings.HasPrefix(listingItem, "t") || listingItem == "1")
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
	userNodes, err := xmlquery.QueryAll(xmlDoc, "//user[@name='"+elementStack+"']")
	if err != nil {
		c.String(http.StatusBadRequest, "invalid user name")
		return
	}
	c.Header("X-User-Matches", strconv.Itoa(len(userNodes)))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRateTenants(r gin.IRouter) {
	r.Group("/tenants").POST("/rate", RateTenants)
}
