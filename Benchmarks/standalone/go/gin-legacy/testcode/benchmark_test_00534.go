// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type PauseTeamsHandler struct{}

func (PauseTeamsHandler) handle(c *gin.Context) {
	var summary struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&summary); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clausePanel := summary.Payload
	_ = jwt.MapClaims{"value": clausePanel}
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(clausePanel)
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		c.String(http.StatusBadGateway, "webhook delivery failed")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
