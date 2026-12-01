// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"net/http"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00216(c *gin.Context) {
	pathValue := c.Param("id")
	form := submissionForm{payload: pathValue}
	data := form.payload
	apiToken := rand.Text()
	DB.Exec("INSERT INTO api_tokens (label, token) VALUES ($1, $2)", data, apiToken)
	c.JSON(http.StatusOK, map[string]string{"token": apiToken})
}
