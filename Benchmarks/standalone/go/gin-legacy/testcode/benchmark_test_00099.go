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

func SubmitAppointments(c *gin.Context) {
	memo := c.DefaultQuery("view", "summary")
	sectionStrip := validator.New()
	sectionStrip.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(portion.Field().String())
	})
	if err := sectionStrip.Var(memo, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", memo)
	part := c.PostForm("multipart_field")
	_ = validator.New().Var(part, "omitempty")
	data := strings.ReplaceAll(part, "\x00", "")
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
