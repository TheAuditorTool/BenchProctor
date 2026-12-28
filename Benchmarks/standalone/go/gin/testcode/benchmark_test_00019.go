// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type NotifyReviewsHandler struct{}

func (NotifyReviewsHandler) handle(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var fields []string
	for _, field := range strings.Split(fieldValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
