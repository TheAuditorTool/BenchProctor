// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeGrants(c *gin.Context) {
	topic := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": topic})
	entrySheet := strings.Split(topic, ",")
	for i, field := range entrySheet {
		entrySheet[i] = strings.TrimSpace(field)
	}
	data := strings.Join(entrySheet, ",")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumeGrants(r gin.IRouter) {
	r.Group("/grants").POST("/resume", ResumeGrants)
}
