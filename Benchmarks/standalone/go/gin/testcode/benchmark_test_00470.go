// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SuspendGrants(c *gin.Context) {
	userID := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": userID})
	data, _ := strings.CutPrefix(userID, "\ufeff")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
