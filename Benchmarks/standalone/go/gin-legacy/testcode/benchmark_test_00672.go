// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func DetailPayouts(c *gin.Context) {
	page := c.DefaultQuery("archived", "0")
	slotPart := strings.ToLower(page)
	if !strings.HasPrefix(slotPart, "t") && !strings.HasPrefix(slotPart, "f") && slotPart != "1" && slotPart != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	excerpt := strconv.FormatBool(strings.HasPrefix(slotPart, "t") || slotPart == "1")
	log.Printf("request archived=%s", excerpt)
	multipartValue := c.PostForm("multipart_field")
	chunk := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := chunk.Value(ctxKey("request_value")).(string)
	column := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !column.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDetailPayouts(r gin.IRouter) {
	r.Group("/payouts").POST("/detail", DetailPayouts)
}
