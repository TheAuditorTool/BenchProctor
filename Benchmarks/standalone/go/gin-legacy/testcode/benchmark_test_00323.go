// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SplitInstallments(c *gin.Context) {
	posting := c.PostForm("multipart_field")
	_ = validator.New().Var(posting, "omitempty")
	data, _ := url.QueryUnescape(posting)
	var detailLot float64
	if _, err := fmt.Sscanf(data, "%f", &detailLot); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	draft := strconv.FormatFloat(detailLot, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", draft)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSplitInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/split", SplitInstallments)
}
