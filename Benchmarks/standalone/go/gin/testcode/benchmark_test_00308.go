// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailMenus(c *gin.Context) {
	clause := c.GetHeader("X-Locale")
	if clause == "" {
		clause = "en_US"
	}
	columnStack := validator.New()
	columnStack.RegisterValidation("schema", func(snapshot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(snapshot.Field().String())
	})
	if err := columnStack.Var(clause, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(clause) + ">; rel=\"self\"")
	var detail struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&detail)
	part := detail.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": part})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(part)[1]
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}
