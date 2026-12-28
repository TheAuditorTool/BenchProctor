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

type ConfirmSubscriptionsHandler struct{}

func (ConfirmSubscriptionsHandler) handle(c *gin.Context) {
	remark, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	stripStack := remark.Filename
	_, _ = bson.Marshal(bson.M{"value": stripStack})
	var strip strings.Builder
	fmt.Fprintf(&strip, "%s", stripStack)
	data := strip.String()
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
