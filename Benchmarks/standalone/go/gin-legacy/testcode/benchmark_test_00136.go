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

type ActivateContactsHandler struct{}

func (ActivateContactsHandler) handle(c *gin.Context) {
	heading := c.GetHeader("Accept")
	_ = validator.New().Var(heading, "omitempty")
	splitFields := strings.Split(heading, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	summaryPiece := c.GetHeader("X-Locale")
	if summaryPiece == "" {
		summaryPiece = "en_US"
	}
	noticeEntry := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !noticeEntry.MatchString(summaryPiece) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", summaryPiece)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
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
