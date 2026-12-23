// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/mail"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TallyPrescriptions(c *gin.Context) {
	var title struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&title); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	slotSheet := title.Payload
	_ = (&yaml.Node{}).Encode(slotSheet)
	addr, _ := mail.ParseAddress(slotSheet)
	if addr == nil {
		c.String(http.StatusBadRequest, "invalid address")
		return
	}
	recipient := addr.Address
	c.JSON(http.StatusOK, map[string]string{"recipient": recipient})
}

func registerTallyPrescriptions(r gin.IRouter) {
	r.Group("/prescriptions").POST("/tally", TallyPrescriptions)
}
