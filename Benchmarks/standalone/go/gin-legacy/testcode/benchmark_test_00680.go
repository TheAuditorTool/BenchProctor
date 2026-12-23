// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func TransferPeriods(c *gin.Context) {
	item, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptEntry := string(item)
	_ = jwt.MapClaims{"value": excerptEntry}
	var data string
	if len(excerptEntry) > 0 {
		data = excerptEntry
	} else {
		data = "default"
	}
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
