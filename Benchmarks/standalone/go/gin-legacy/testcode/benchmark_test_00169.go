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
	"gopkg.in/yaml.v3"
)

func ResumeCategories(c *gin.Context) {
	strip := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(strip)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(strip)[1]
	sampleItem := data
	if len(sampleItem) > 0 && strings.ContainsRune("=+-@\t\r", rune(sampleItem[0])) {
		sampleItem = "'" + sampleItem
	}
	sampleItem = `"` + strings.ReplaceAll(sampleItem, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", sampleItem, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}
