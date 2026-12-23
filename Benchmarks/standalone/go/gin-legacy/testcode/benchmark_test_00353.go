// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmAccounts(c *gin.Context) {
	part := c.DefaultQuery("view", "summary")
	itemStrip := validator.New()
	itemStrip.RegisterValidation("schema", func(card validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(card.Field().String())
	})
	if err := itemStrip.Var(part, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", part)
	element := c.PostForm("multipart_field")
	_ = validator.New().Var(element, "omitempty")
	data := strings.ReplaceAll(element, "\x00", "")
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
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

func registerConfirmAccounts(r gin.IRouter) {
	r.Group("/accounts").POST("/confirm", ConfirmAccounts)
}
