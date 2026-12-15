// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/mail"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReassignEstimatesHandler struct{}

func (ReassignEstimatesHandler) handle(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(nestedValue)
	data := draftBuf.String()
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}
