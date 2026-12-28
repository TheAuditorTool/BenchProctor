// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReviewLocationsHandler struct{}

func (ReviewLocationsHandler) handle(c *gin.Context) {
	sample := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(sample)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sample)[1]
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
