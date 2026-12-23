// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicateWorkorders(c *gin.Context) {
	passage := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": passage})
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", passage)
	data := relayBuilder.String()
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
