// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func ApprovePurchases(c *gin.Context) {
	title, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sampleStrip := string(title)
	data := strings.Join(strings.FieldsFunc(sampleStrip, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	extent := c.GetHeader("X-Direction")
	if extent == "" {
		extent = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(extent) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", extent)
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
