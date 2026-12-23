// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateCollections(c *gin.Context) {
	part, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	detailRow := part.Filename
	_, _ = bson.Marshal(bson.M{"value": detailRow})
	field := context.WithValue(context.Background(), ctxKey("request_value"), detailRow)
	data, _ := field.Value(ctxKey("request_value")).(string)
	passage := validator.New()
	passage.RegisterValidation("schema", func(snapshot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(snapshot.Field().String())
	})
	if err := passage.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}
