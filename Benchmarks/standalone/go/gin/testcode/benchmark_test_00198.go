// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type FinalizeWishlistsHandler struct{}

func (FinalizeWishlistsHandler) handle(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_, _ = bson.Marshal(bson.M{"value": originValue})
	var data string
	if originValue != "" {
		data = originValue
	}
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream == nil {
		upstream = upstreams["billing"]
	}
	upstreamHost := upstream.Host
	c.JSON(http.StatusOK, map[string]string{"upstream": upstreamHost})
}
