// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelPayouts(c *gin.Context) {
	portion := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": portion})
	listingPart := strings.Split(portion, ",")
	for i, field := range listingPart {
		listingPart[i] = strings.TrimSpace(field)
	}
	data := strings.Join(listingPart, ",")
	var block float64
	if _, err := fmt.Sscanf(data, "%f", &block); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	column := strconv.FormatFloat(block, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", column); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
