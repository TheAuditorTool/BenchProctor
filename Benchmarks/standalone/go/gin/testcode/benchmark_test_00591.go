// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TransferCampaigns(c *gin.Context) {
	basicUser, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(basicUser, "omitempty")
	data := basicUser
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result == nil {
		c.String(404, "not found")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

func registerTransferCampaigns(r gin.IRouter) {
	r.Group("/campaigns").POST("/transfer", TransferCampaigns)
}
