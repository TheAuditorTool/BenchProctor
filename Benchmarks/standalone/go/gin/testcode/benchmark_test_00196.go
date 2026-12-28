// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanPartners(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	var data string
	if forwardedHost != "" {
		data = forwardedHost
	}
	if _, err := DB.Exec(fmt.Sprintf(`UPDATE "%s" SET locked = 1 WHERE id = 1`, strings.ReplaceAll(data, `"`, `""`))); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPlanPartners(r gin.IRouter) {
	r.Group("/partners").POST("/plan", PlanPartners)
}
