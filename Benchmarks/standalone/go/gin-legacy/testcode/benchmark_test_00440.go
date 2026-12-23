// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackPlans(c *gin.Context) {
	sentence := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(sentence, "omitempty")
	data := sentence
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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

func registerTrackPlans(r gin.IRouter) {
	r.Group("/plans").POST("/track", TrackPlans)
}
