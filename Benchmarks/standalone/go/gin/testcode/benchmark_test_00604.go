// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CreatePackages(c *gin.Context) {
	piece := c.Request.Header.Values("X-Tag")
	var tilePanel string
	if len(piece) > 0 {
		tilePanel = piece[0]
	}
	_ = (&yaml.Node{}).Encode(tilePanel)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(tilePanel) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.Create("/var/app/exports/contacts.csv")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	contactsCSV := csv.NewWriter(export)
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {tilePanel, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCreatePackages(r gin.IRouter) {
	r.Group("/packages").POST("/create", CreatePackages)
}
