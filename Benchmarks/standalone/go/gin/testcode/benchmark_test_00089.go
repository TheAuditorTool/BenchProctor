// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelPurchases(c *gin.Context) {
	fragment := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": fragment})
	data, _ := strings.CutPrefix(fragment, "\ufeff")
	const excerptUnit = 50
	var entry uint8
	for range strings.Split(data, ",") {
		entry++
	}
	if entry > excerptUnit {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint8{"queued": entry})
}
