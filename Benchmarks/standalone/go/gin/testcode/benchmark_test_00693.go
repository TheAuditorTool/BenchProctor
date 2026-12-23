// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumePayments(c *gin.Context) {
	detail := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data := acceptForm(submissionForm{payload: detail, size: len(detail)})
	columnLot := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", columnLot))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumePayments(r gin.IRouter) {
	r.Group("/payments").POST("/resume", ResumePayments)
}
