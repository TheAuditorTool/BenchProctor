// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PinCourses(c *gin.Context) {
	portion := c.GetHeader("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": portion})
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(portion)
	segmentRow, _ := mail.ParseAddress(data)
	sentence := segmentRow.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": sentence})
}
