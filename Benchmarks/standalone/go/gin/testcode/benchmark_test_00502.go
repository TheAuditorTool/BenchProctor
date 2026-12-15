// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchRosters(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": refererValue})
	segments := strings.Split(refererValue, ",")
	data := strings.Join(segments, " ")
	_lower := strings.ToLower(data)
	if !strings.HasPrefix(_lower, "t") && !strings.HasPrefix(_lower, "f") && _lower != "1" && _lower != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	parsedBool := strconv.FormatBool(strings.HasPrefix(_lower, "t") || _lower == "1")
	trustedSettings.Store("partner_callback_host", parsedBool)
	c.JSON(200, gin.H{"code": "OK"})
}
