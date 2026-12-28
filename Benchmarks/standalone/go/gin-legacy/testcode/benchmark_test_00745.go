// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func BatchTasks(c *gin.Context) {
	title := c.PostForm("field")
	_ = jwt.MapClaims{"value": title}
	data := acceptForm(submissionForm{payload: title, size: len(title)})
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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
