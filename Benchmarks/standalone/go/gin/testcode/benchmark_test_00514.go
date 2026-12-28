// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/mail"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanPrices(c *gin.Context) {
	column, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	recordColumn := column.Filename
	_, _ = bson.Marshal(bson.M{"value": recordColumn})
	var detail strings.Builder
	fmt.Fprintf(&detail, "%s", recordColumn)
	data := detail.String()
	addr, _ := mail.ParseAddress(data)
	if addr != nil {
		recipient := addr.Address
		c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
	} else {
		c.String(http.StatusBadRequest, "invalid address")
	}
}
