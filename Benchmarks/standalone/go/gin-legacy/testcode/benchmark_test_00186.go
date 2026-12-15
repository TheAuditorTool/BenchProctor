// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ReopenWishlistsHandler struct{}

func (ReopenWishlistsHandler) handle(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), headerValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	processed := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, processed, nil)
	if err != nil {
		c.String(http.StatusBadRequest, err.Error())
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
