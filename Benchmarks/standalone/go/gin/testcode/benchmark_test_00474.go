// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/antchfx/xmlquery"
	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PlanMenus(c *gin.Context) {
	hostValue := c.Request.Host
	_ = validator.New().Var(hostValue, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", hostValue)
	data := relayBuilder.String()
	xmlDoc, xmlErr := xmlquery.Parse(strings.NewReader("<root><user/></root>"))
	if xmlErr != nil {
		c.String(http.StatusInternalServerError, xmlErr.Error())
		return
	}
	xmlquery.FindOne(xmlDoc, "//user[@name='"+data+"']")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPlanMenus(r gin.IRouter) {
	r.Group("/menus").POST("/plan", PlanMenus)
}
