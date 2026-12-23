// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyPayments(c *gin.Context) {
	summary, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	captionCard := summary.Filename
	_, _ = bson.Marshal(bson.M{"value": captionCard})
	detail := strings.NewReplacer("\x00", "").Replace
	data := detail(captionCard)
	field := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !field.MatchString(data) {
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
