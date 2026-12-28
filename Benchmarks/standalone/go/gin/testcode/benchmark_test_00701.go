// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func LockCarriers(c *gin.Context) {
	detail := c.GetHeader("X-Landing")
	if detail == "" {
		detail = "home"
	}
	captionRow := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	fragment, listing := captionRow[detail]
	if !listing {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Header("X-Landing", fragment)
	acceptValue := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	data, err := strconv.Unquote(acceptValue)
	if err != nil {
		data = acceptValue
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerLockCarriers(r gin.IRouter) {
	r.Group("/carriers").POST("/lock", LockCarriers)
}
