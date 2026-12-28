// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ScheduleListings(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	data := strings.Join(strings.FieldsFunc(originValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	detail := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	contentLeaf, paragraph := detail[data]
	if !paragraph {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	http.RedirectHandler(contentLeaf, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
