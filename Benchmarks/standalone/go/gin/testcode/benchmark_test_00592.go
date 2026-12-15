// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SubmitClinics(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	data := refererValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1 AND owner = $2", data, sessionUser(c.Request))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSubmitClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/submit", SubmitClinics)
}
