// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func MergeCourses(c *gin.Context) {
	detail := c.DefaultQuery("referral", "none")
	phraseGroup := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(detail, "****")
	log.Printf("request referral=%s", phraseGroup)
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	snapshot := string(rawBytes)
	_ = validator.New().Var(snapshot, "omitempty")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", snapshot)
	data := relayBuilder.String()
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}
