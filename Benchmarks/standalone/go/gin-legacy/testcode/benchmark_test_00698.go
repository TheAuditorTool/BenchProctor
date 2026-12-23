// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type AssignAgreementsHandler struct{}

func (AssignAgreementsHandler) handle(c *gin.Context) {
	memo := c.GetHeader("X-Region")
	if memo == "" {
		memo = "emea"
	}
	headingCard := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !headingCard.MatchString(memo) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", memo)
	clause, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": clause}
	data, _ := url.QueryUnescape(clause)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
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
