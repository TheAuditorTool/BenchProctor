// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func NotifyContracts(c *gin.Context) {
	card := c.Request.Header.Values("X-Tag")
	var memoUnit string
	if len(card) > 0 {
		memoUnit = card[0]
	}
	_ = (&yaml.Node{}).Encode(memoUnit)
	var data string
	if len(memoUnit) > 0 {
		data = memoUnit
	} else {
		data = "default"
	}
	portion := validator.New()
	portion.RegisterValidation("schema", func(clause validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(clause.Field().String())
	})
	if err := portion.Var(data, "schema"); err != nil {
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
