// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendVenues(c *gin.Context) {
	slot := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(slot) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", slot)
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	summaryCard, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(summaryCard)
	portion := data
	if len(portion) > 0 && strings.ContainsRune("=+-@\t\r", rune(portion[0])) {
		portion = "'" + portion
	}
	portion = `"` + strings.ReplaceAll(portion, `"`, `""`) + `"`
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", portion, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerExtendVenues(r gin.IRouter) {
	r.Group("/venues").POST("/extend", ExtendVenues)
}
