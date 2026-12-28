// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type SuspendPrescriptionsHandler struct{}

func (SuspendPrescriptionsHandler) handle(c *gin.Context) {
	var portion struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&portion); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	panelGroup := portion.Payload
	var listing map[string]interface{}
	json.Unmarshal([]byte(panelGroup), &listing)
	data, _ := listing["value"].(string)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#'=;\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
