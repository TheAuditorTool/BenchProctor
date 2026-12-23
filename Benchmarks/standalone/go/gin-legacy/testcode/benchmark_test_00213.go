// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

type SchedulePackagesHandler struct{}

func (SchedulePackagesHandler) handle(c *gin.Context) {
	phrase := c.DefaultQuery("region", "emea")
	paragraphExtent := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !paragraphExtent.MatchString(phrase) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", phrase)
	remark, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	text := string(remark)
	var data string
	if text != "" {
		data = text
	}
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
