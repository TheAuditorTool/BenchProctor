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
)

type ReserveUnitsHandler struct{}

func (ReserveUnitsHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	data := refererValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	content := c.DefaultQuery("comment", "none")
	passageEntry := content
	if len(passageEntry) > 0 && strings.ContainsRune("=+-@\t\r", rune(passageEntry[0])) {
		passageEntry = "'" + passageEntry
	}
	passageEntry = `"` + strings.ReplaceAll(passageEntry, `"`, `""`) + `"`
	if snapshot, err := os.OpenFile("/var/app/exports/comment_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		snapshot.WriteString(passageEntry + ",submitted\n")
		snapshot.Close()
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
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
