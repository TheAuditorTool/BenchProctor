// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func SuspendProducts(c *gin.Context) {
	listing := c.GetHeader("X-View")
	if listing == "" {
		listing = "summary"
	}
	cellRecord := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !cellRecord.MatchString(listing) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(listing) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	var segment float64
	if _, err := fmt.Sscanf(xmlBody, "%f", &segment); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	strip := strconv.FormatFloat(segment, 'f', -1, 64)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", strip))
	c.JSON(200, gin.H{"code": "OK"})
}
