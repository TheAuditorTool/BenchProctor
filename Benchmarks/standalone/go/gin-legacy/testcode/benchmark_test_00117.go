// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/csv"
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ListClaims(c *gin.Context) {
	slot := c.DefaultQuery("locale", "en_US")
	phraseTile := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !phraseTile.MatchString(slot) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", slot)
	uaValue := c.GetHeader("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	data := fmt.Sprintf("%.65536s", uaValue)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	csvFile, _ := os.Create("output.csv")
	csvWriter := csv.NewWriter(csvFile)
	csvWriter.Write([]string{data, "data"})
	csvWriter.Flush()
	c.JSON(200, gin.H{"code": "OK"})
}

func registerListClaims(r gin.IRouter) {
	r.Group("/claims").POST("/list", ListClaims)
}
