// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/http/httputil"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func RestorePromotions(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": headerValue})
	data := fmt.Sprintf("%.65536s", headerValue)
	section, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid upstream")
		return
	}
	httputil.NewSingleHostReverseProxy(section).ServeHTTP(c.Writer, c.Request)
}
