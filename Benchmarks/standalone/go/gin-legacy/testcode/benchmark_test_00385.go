// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type CancelClaimsHandler struct{}

func (CancelClaimsHandler) handle(c *gin.Context) {
	region := c.GetHeader("X-Region")
	if region == "" {
		region = "emea"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	element := reqBody.Item.Value
	_ = jwt.MapClaims{"value": element}
	partUnit := strings.Split(element, ",")
	data := strings.Join(partUnit, " ")
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
