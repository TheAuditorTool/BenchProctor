// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReconcileGrants(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": uaValue}
	var data string
	if uaValue != "" {
		data = uaValue
	}
	ioutil.WriteFile("/var/app/data/"+data, []byte("data"), 0644)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReconcileGrants(r gin.IRouter) {
	r.Group("/grants").POST("/reconcile", ReconcileGrants)
}
