// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TrackFulfillments(c *gin.Context) {
	note := c.GetHeader("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": note})
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(note)
	titleLine, _ := mail.ParseAddress(data)
	if titleLine == nil {
		titleLine = &mail.Address{}
	}
	slot := titleLine.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": slot})
}
