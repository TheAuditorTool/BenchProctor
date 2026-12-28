// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TallyExpenses(c *gin.Context) {
	var block struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&block); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	textUnit := block.Item.Value
	_, _ = bson.Marshal(bson.M{"value": textUnit})
	note := strings.Split(textUnit, ",")
	for i, field := range note {
		note[i] = strings.TrimSpace(field)
	}
	data := strings.Join(note, ",")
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

func registerTallyExpenses(r gin.IRouter) {
	r.Group("/expenses").POST("/tally", TallyExpenses)
}
