// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanEvents(c *gin.Context) {
	detail, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowColumn := string(detail)
	_, _ = bson.Marshal(bson.M{"value": rowColumn})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(rowColumn) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
