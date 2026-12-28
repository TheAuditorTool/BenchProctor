// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergePartners(c *gin.Context) {
	var summary struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&summary); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingBlock := summary.Payload
	_, _ = bson.Marshal(bson.M{"value": headingBlock})
	var block map[string]interface{}
	json.Unmarshal([]byte(headingBlock), &block)
	data, _ := block["value"].(string)
	tile := c.GetHeader("X-Theme")
	if tile == "" {
		tile = "classic"
	}
	panel := validator.New()
	panel.RegisterValidation("schema", func(cellPart validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(cellPart.Field().String())
	})
	if err := panel.Var(tile, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", tile)
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}
