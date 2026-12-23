// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

type SubmitTermsHandler struct{}

func (SubmitTermsHandler) handle(c *gin.Context) {
	var portion struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&portion)
	cardPage := portion.Variables["input"]
	data, _ := strings.CutPrefix(cardPage, "\ufeff")
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
