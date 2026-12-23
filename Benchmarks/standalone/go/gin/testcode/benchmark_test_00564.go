// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailSurveys(c *gin.Context) {
	chunk := c.GetHeader("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	data, _ := strings.CutPrefix(chunk, "\ufeff")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9_.#\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	columnPiece := fmt.Sprintf("SELECT * FROM users WHERE id = '%s'", data)
	rows, err := DB.Query(columnPiece)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDetailSurveys(r gin.IRouter) {
	r.Group("/surveys").POST("/detail", DetailSurveys)
}
