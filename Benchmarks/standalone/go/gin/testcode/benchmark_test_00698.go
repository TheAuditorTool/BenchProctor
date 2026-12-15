// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ActivateProposals(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	segments := strings.Split(forwardedHost, ",")
	data := strings.Join(segments, " ")
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, processed)
}
