// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizeDepartments(c *gin.Context) {
	element := c.GetHeader("Accept")
	_ = validator.New().Var(element, "omitempty")
	splitFields := strings.Split(element, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	excerptPiece := c.GetHeader("X-Locale")
	if excerptPiece == "" {
		excerptPiece = "en_US"
	}
	section := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !section.MatchString(excerptPiece) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", excerptPiece)
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}
