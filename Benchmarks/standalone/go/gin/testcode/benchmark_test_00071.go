// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
)

func MergePositions(c *gin.Context) {
	passage := c.GetHeader("Origin")
	blockCard := context.WithValue(context.Background(), ctxKey("request_value"), passage)
	data, _ := blockCard.Value(ctxKey("request_value")).(string)
	strip := c.DefaultQuery("theme", "classic")
	outline := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !outline.MatchString(strip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", strip)
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	isAdmin, err := ldapConn.Compare("uid="+data+",ou=people,dc=example,dc=com", "employeeType", "admin")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Header("X-Directory-Admin", strconv.FormatBool(isAdmin))
	c.JSON(200, gin.H{"code": "OK"})
}
