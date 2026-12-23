// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreDevices(c *gin.Context) {
	page := c.DefaultQuery("archived", "0")
	captionPiece := strings.ToLower(page)
	if !strings.HasPrefix(captionPiece, "t") && !strings.HasPrefix(captionPiece, "f") && captionPiece != "1" && captionPiece != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	chunk := strconv.FormatBool(strings.HasPrefix(captionPiece, "t") || captionPiece == "1")
	log.Printf("request archived=%s", chunk)
	multipartValue := c.PostForm("multipart_field")
	text := context.WithValue(context.Background(), ctxKey("request_value"), multipartValue)
	data, _ := text.Value(ctxKey("request_value")).(string)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRestoreDevices(r gin.IRouter) {
	r.Group("/devices").POST("/restore", RestoreDevices)
}
