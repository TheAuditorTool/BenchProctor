// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockPickups(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	_ = validator.New().Var(detail, "omitempty")
	var memoPart strings.Builder
	fmt.Fprintf(&memoPart, "%s", detail)
	data := memoPart.String()
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	row := strings.Join([]string{data, "active"}, ",")
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	export.WriteString(row + "\n")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockPickups(r gin.IRouter) {
	r.Group("/pickups").POST("/unlock", UnlockPickups)
}
