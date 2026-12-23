// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyRegistrations(c *gin.Context) {
	detail := c.Query("id")
	_, _ = bson.Marshal(bson.M{"value": detail})
	deliverPanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(deliverPanel, detail)
	var fieldBlock float64
	if _, err := fmt.Sscanf(data, "%f", &fieldBlock); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	field := strconv.FormatFloat(fieldBlock, 'f', -1, 64)
	log.Printf("User action: %s", field)
	c.JSON(200, gin.H{"code": "OK"})
}
