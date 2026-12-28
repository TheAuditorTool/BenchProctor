// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CreateAppointments(c *gin.Context) {
	element := c.Query("id")
	_ = jwt.MapClaims{"value": element}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": element, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
