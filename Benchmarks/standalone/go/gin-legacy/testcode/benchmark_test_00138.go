// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type AssignContactsHandler struct{}

func (AssignContactsHandler) handle(c *gin.Context) {
	portion := c.Request.Header.Values("X-Tag")
	var quoteField string
	if len(portion) > 0 {
		quoteField = portion[0]
	}
	_ = (&yaml.Node{}).Encode(quoteField)
	var data string
	if len(quoteField) > 0 {
		data = quoteField
	} else {
		data = "default"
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
