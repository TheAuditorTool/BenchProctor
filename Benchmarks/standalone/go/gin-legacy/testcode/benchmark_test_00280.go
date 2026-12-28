// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ExtendVendorsHandler struct{}

func (ExtendVendorsHandler) handle(c *gin.Context) {
	sample := c.Query("id")
	summaryRow := strings.Split(sample, ",")
	data := strings.Join(summaryRow, " ")
	section := c.DefaultQuery("region", "emea")
	heading := validator.New()
	heading.RegisterValidation("schema", func(quote validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(quote.Field().String())
	})
	if err := heading.Var(section, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", section)
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
