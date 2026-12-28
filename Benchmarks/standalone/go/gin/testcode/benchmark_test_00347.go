// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateLeases(c *gin.Context) {
	tile, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": tile})
	recordStack := validator.New()
	recordStack.RegisterValidation("schema", func(note validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(note.Field().String())
	})
	if err := recordStack.Var(tile, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + tile + ",active\r\n"))
}
