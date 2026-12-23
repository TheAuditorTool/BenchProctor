// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PublishCollections(c *gin.Context) {
	var element struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&element); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	listingExtent := element.Payload
	_ = jwt.MapClaims{"value": listingExtent}
	data := fmt.Sprintf("%.65536s", listingExtent)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")
	if !validPattern.MatchString(data) {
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
	if err := contactsCSV.WriteAll([][]string{{"name", "status"}, {data, "active"}}); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPublishCollections(r gin.IRouter) {
	r.Group("/collections").POST("/publish", PublishCollections)
}
