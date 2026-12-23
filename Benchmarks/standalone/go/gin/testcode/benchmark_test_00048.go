// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PinAppointments(c *gin.Context) {
	fieldValue := c.PostForm("field")
	element := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(element, r) {
			return -1
		}
		return r
	}, fieldValue)
	topicPart := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	block, err := topicPart.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	block.Body.Close()
	if block.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPinAppointments(r gin.IRouter) {
	r.Group("/appointments").POST("/pin", PinAppointments)
}
