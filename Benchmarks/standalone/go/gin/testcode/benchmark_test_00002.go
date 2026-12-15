// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReconcileVenues(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	data := strings.Join(strings.FieldsFunc(forwardedHost, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}
