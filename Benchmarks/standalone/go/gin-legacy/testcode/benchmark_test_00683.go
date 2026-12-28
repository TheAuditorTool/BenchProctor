// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io/ioutil"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type NotifyInstallmentsHandler struct{}

func (NotifyInstallmentsHandler) handle(c *gin.Context) {
	cell, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	passageTile := string(cell)
	data := strings.Join(strings.FieldsFunc(passageTile, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	element := c.GetHeader("X-Direction")
	if element == "" {
		element = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(element) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", element)
	var rowSheet float64
	if _, err := fmt.Sscanf(data, "%f", &rowSheet); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	cardGroup := strconv.FormatFloat(rowSheet, 'f', -1, 64)
	trustedSettings.Store("partner_callback_host", cardGroup)
	c.JSON(200, gin.H{"code": "OK"})
}
