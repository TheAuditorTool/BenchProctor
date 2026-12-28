// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ActivateRegistrations(c *gin.Context) {
	element := c.GetHeader("X-View")
	if element == "" {
		element = "summary"
	}
	snapshotSheet := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !snapshotSheet.MatchString(element) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?view=" + url.QueryEscape(element) + ">; rel=\"self\"")
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	xmlBody := string(rawBytes)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", xmlBody))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerActivateRegistrations(r gin.IRouter) {
	r.Group("/registrations").POST("/activate", ActivateRegistrations)
}
