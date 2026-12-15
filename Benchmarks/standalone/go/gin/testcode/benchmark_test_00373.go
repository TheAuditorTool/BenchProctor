// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type CreateBenefitsHandler struct{}

func (CreateBenefitsHandler) handle(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	data := fmt.Sprintf("%.65536s", userID)
	validate := validator.New()
	validate.RegisterValidation("schema", func(fl validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(fl.Field().String())
	})
	if err := validate.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	fmt.Fprintln(os.Stderr, "user action: "+processed)
	c.JSON(200, gin.H{"code": "OK"})
}
