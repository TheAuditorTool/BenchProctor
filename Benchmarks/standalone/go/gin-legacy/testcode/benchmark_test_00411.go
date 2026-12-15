// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockClinics(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data, _ := url.QueryUnescape(fieldValue)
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
