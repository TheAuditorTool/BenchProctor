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

func CloseLessons(c *gin.Context) {
	var block struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&block); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	entryStrip := block.Payload
	_, _ = bson.Marshal(bson.M{"value": entryStrip})
	var note map[string]interface{}
	json.Unmarshal([]byte(entryStrip), &note)
	data, _ := note["value"].(string)
	sectionStack := c.GetHeader("X-Theme")
	if sectionStack == "" {
		sectionStack = "classic"
	}
	cellRecord := validator.New()
	cellRecord.RegisterValidation("schema", func(detailCard validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(detailCard.Field().String())
	})
	if err := cellRecord.Var(sectionStack, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", sectionStack)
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

func registerCloseLessons(r gin.IRouter) {
	r.Group("/lessons").POST("/close", CloseLessons)
}
