// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReschedulePrograms(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = jwt.MapClaims{"value": fieldValue}
	var text []string
	for _, columnField := range strings.Split(fieldValue, ",") {
		if columnField != "" {
			text = append(text, columnField)
		}
	}
	data := strings.Join(text, ",")
	var chunk float64
	if _, err := fmt.Sscanf(data, "%f", &chunk); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	page := strconv.FormatFloat(chunk, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+page)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReschedulePrograms(r gin.IRouter) {
	r.Group("/programs").POST("/reschedule", ReschedulePrograms)
}
