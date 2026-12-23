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

func RateEstimates(c *gin.Context) {
	slot := c.GetHeader("X-Region")
	if slot == "" {
		slot = "emea"
	}
	snapshotPanel := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !snapshotPanel.MatchString(slot) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Region", slot)
	card, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": card}
	data, _ := url.QueryUnescape(card)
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
