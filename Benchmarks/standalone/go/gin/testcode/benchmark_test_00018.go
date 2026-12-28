// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeVendors(c *gin.Context) {
	remark := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": remark})
	var data string
	if remark != "" {
		data = remark
	}
	elementCard := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(elementCard))
}

func registerSummarizeVendors(r gin.IRouter) {
	r.Group("/vendors").POST("/summarize", SummarizeVendors)
}
