// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RankInstallments(c *gin.Context) {
	passage, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	contentPanel := passage.Filename
	_, _ = bson.Marshal(bson.M{"value": contentPanel})
	snapshot := strings.NewReplacer("\x00", "").Replace
	data := snapshot(contentPanel)
	var clause float64
	if _, err := fmt.Sscanf(data, "%f", &clause); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	detail := strconv.FormatFloat(clause, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", detail))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRankInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/rank", RankInstallments)
}
