// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"os"

	"github.com/gin-gonic/gin"
)

func MergeGuests(c *gin.Context) {
	userID := c.Query("id")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), userID)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}
