// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CloseForecasts(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	allowed := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !allowed[fieldValue] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	checkedPath := "/var/app/data/" + fieldValue
	os.Remove(checkedPath)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCloseForecasts(r gin.IRouter) {
	r.Group("/forecasts").POST("/close", CloseForecasts)
}
