// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PrioritizeTermsHandler struct{}

func (PrioritizeTermsHandler) handle(c *gin.Context) {
	chunk, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	phraseLot := chunk.Filename
	_ = validator.New().Var(phraseLot, "omitempty")
	data := strings.Join(strings.FieldsFunc(phraseLot, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	element := validator.New()
	element.RegisterValidation("schema", func(postingGroup validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(postingGroup.Field().String())
	})
	if err := element.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
