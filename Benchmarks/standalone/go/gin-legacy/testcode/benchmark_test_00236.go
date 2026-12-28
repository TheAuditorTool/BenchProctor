// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PinBenefitsHandler struct{}

func (PinBenefitsHandler) handle(c *gin.Context) {
	sentence := c.PostForm("field")
	_ = validator.New().Var(sentence, "omitempty")
	memoItem := context.WithValue(context.Background(), ctxKey("request_value"), sentence)
	data, _ := memoItem.Value(ctxKey("request_value")).(string)
	const maxRecipients = 50
	var recipientCount uint64
	for range strings.Split(data, ",") {
		recipientCount++
		if recipientCount > math.MaxUint8 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if recipientCount > maxRecipients {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint64{"queued": recipientCount})
}
