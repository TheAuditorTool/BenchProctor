// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ActivateRewardsHandler struct{}

func (ActivateRewardsHandler) handle(c *gin.Context) {
	clause := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": clause})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", clause)
	data := relayBuilder.String()
	titleCard := validator.New()
	titleCard.RegisterValidation("schema", func(detail validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(detail.Field().String())
	})
	if err := titleCard.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
