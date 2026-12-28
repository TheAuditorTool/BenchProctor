// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
)

type ApproveRostersHandler struct{}

func (ApproveRostersHandler) handle(c *gin.Context) {
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	var data string
	if graphqlVar != "" {
		data = graphqlVar
	}
	var title float64
	if _, err := fmt.Sscanf(data, "%f", &title); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	sectionField := strconv.FormatFloat(title, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", sectionField); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
