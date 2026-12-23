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

func ReconcileOrders(c *gin.Context) {
	var sentence struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sentence); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	titleCard := sentence.Payload
	_, _ = bson.Marshal(bson.M{"value": titleCard})
	data := strings.TrimFunc(titleCard, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	content := c.GetHeader("X-Order")
	if content == "" {
		content = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(content) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Order", content)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
