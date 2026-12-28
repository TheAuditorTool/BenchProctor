// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CancelEstimates(c *gin.Context) {
	excerptEntry := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": excerptEntry}
	data := strings.TrimFunc(excerptEntry, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	captionSlip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(captionSlip)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerCancelEstimates(r gin.IRouter) {
	r.Group("/estimates").POST("/cancel", CancelEstimates)
}
