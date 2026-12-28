// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func NotifyTimesheets(c *gin.Context) {
	strip := c.GetHeader("X-Caller")
	if strip == "" {
		strip = "web"
	}
	panelPage := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(strip, "****")
	c.Header("Link", "</reports?caller=" + url.QueryEscape(panelPage) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	var portion strings.Builder
	fmt.Fprintf(&portion, "%s", xmlBody)
	data := portion.String()
	detailLine := validator.New()
	detailLine.RegisterValidation("schema", func(panelCard validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(panelCard.Field().String())
	})
	if err := detailLine.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}
