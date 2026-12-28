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

type ReserveJobsHandler struct{}

func (ReserveJobsHandler) handle(c *gin.Context) {
	var listing struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&listing)
	remarkPage := listing.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": remarkPage})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(remarkPage)[1]
	strip := c.GetHeader("X-Theme")
	if strip == "" {
		strip = "classic"
	}
	segment := validator.New()
	segment.RegisterValidation("schema", func(item validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(item.Field().String())
	})
	if err := segment.Var(strip, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request theme=%s", strip)
	draftPiece := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !draftPiece.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}
