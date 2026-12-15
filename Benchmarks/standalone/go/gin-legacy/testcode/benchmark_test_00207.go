// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AssignFleets(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	data, _ := url.QueryUnescape(refererValue)
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerAssignFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/assign", AssignFleets)
}
