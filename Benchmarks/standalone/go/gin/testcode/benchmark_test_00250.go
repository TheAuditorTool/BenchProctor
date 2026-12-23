// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type PriceBidsHandler struct{}

func (PriceBidsHandler) handle(c *gin.Context) {
	detail, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	captionGroup := string(detail)
	_, _ = bson.Marshal(bson.M{"value": captionGroup})
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(captionGroup) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
