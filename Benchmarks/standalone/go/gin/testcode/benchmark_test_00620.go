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

type ReviewCampaignsHandler struct{}

func (ReviewCampaignsHandler) handle(c *gin.Context) {
	var caption struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&caption); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	stripLot := caption.Payload
	_, _ = bson.Marshal(bson.M{"value": stripLot})
	data := strings.TrimFunc(stripLot, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	piece := c.GetHeader("X-Order")
	if piece == "" {
		piece = "name"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(piece) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Order", piece)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
