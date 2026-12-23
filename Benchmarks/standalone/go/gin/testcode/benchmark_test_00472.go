// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func MergeBudgets(c *gin.Context) {
	var snapshot struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&snapshot)
	clauseLeaf := snapshot.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": clauseLeaf})
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", clauseLeaf))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerMergeBudgets(r gin.IRouter) {
	r.Group("/budgets").POST("/merge", MergeBudgets)
}
