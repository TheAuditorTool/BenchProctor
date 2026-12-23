// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type PublishCampaignsHandler struct{}

func (PublishCampaignsHandler) handle(c *gin.Context) {
	var quote struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&quote); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cellItem := quote.Payload
	_ = (&yaml.Node{}).Encode(cellItem)
	addr, _ := mail.ParseAddress(cellItem)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
