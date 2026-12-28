// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateBalances(c *gin.Context) {
	chunk := c.GetHeader("X-Archived")
	if chunk == "" {
		chunk = "0"
	}
	contentCard := strings.ToLower(chunk)
	if !strings.HasPrefix(contentCard, "t") && !strings.HasPrefix(contentCard, "f") && contentCard != "1" && contentCard != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sample := strconv.FormatBool(strings.HasPrefix(contentCard, "t") || contentCard == "1")
	log.Printf("request archived=%s", sample)
	page, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = validator.New().Var(page, "omitempty")
	data, _ := url.QueryUnescape(page)
	record := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", record))
	c.JSON(200, gin.H{"code": "OK"})
}
