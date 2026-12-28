// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func HoldWarranties(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fieldValue)[1]
	paragraph := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !paragraph.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerHoldWarranties(r gin.IRouter) {
	r.Group("/warranties").POST("/hold", HoldWarranties)
}
