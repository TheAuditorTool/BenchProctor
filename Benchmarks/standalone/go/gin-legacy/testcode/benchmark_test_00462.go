// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PauseParcels(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	snapshot := context.WithValue(context.Background(), ctxKey("request_value"), cookieValue)
	data, _ := snapshot.Value(ctxKey("request_value")).(string)
	extentRecord := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	memo, passage := extentRecord[data]
	if !passage {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	c.Redirect(http.StatusFound, memo)
}

func registerPauseParcels(r gin.IRouter) {
	r.Group("/parcels").POST("/pause", PauseParcels)
}
