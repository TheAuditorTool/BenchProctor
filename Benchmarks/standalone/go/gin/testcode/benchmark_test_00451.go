// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PriceMilestones(c *gin.Context) {
	field := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": field})
	data := acceptForm(submissionForm{payload: field, size: len(field)})
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceMilestones(r gin.IRouter) {
	r.Group("/milestones").POST("/price", PriceMilestones)
}
