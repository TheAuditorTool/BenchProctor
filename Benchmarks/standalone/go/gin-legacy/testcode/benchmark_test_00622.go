// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ListSegmentsHandler struct{}

func (ListSegmentsHandler) handle(c *gin.Context) {
	var element struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&element); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	memoPage := element.Item.Value
	_ = validator.New().Var(memoPage, "omitempty")
	var section bytes.Buffer
	section.WriteString(memoPage)
	data := section.String()
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
