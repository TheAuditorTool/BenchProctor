// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanReservations(c *gin.Context) {
	detail := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data, err := strconv.Unquote(detail)
	if err != nil {
		data = detail
	}
	sectionStack := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	remark, noticeUnit := sectionStack[data]
	if !noticeUnit {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, remark)
}
