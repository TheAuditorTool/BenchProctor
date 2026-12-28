// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseTrainings(c *gin.Context) {
	var strip struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&strip)
	cellField := strip.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": cellField})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(cellField)[1]
	listing := c.GetHeader("X-Theme")
	if listing == "" {
		listing = "classic"
	}
	segment := validator.New()
	segment.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(portion.Field().String())
	})
	if err := segment.Var(listing, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", listing)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
