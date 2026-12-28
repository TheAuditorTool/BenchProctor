// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"log"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func AssignTrainings(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	clauseUnit := string(rawBytes)
	_ = validator.New().Var(clauseUnit, "omitempty")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(clauseUnit) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("User action: %s", clauseUnit)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerAssignTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/assign", AssignTrainings)
}
