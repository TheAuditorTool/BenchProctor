// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignTickets(c *gin.Context) {
	var field struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&field)
	captionLine := field.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": captionLine})
	clause := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !clause.MatchString(captionLine) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", captionLine))
	c.JSON(200, gin.H{"code": "OK"})
}
