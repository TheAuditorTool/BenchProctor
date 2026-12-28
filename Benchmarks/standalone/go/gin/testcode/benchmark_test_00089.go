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

func RescheduleCollections(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_, _ = bson.Marshal(bson.M{"value": fieldValue})
	var fields []string
	for _, field := range strings.Split(fieldValue, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	var tilePage float64
	if _, err := fmt.Sscanf(data, "%f", &tilePage); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	outlineSlip := strconv.FormatFloat(tilePage, 'f', -1, 64)
	log.Printf("User action: %s", outlineSlip)
	c.JSON(200, gin.H{"code": "OK"})
}
