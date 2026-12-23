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

func RateProposals(c *gin.Context) {
	segment := c.GetHeader("Origin")
	entrySheet := context.WithValue(context.Background(), ctxKey("request_value"), segment)
	data, _ := entrySheet.Value(ctxKey("request_value")).(string)
	outline := c.DefaultQuery("theme", "classic")
	passage := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !passage.MatchString(outline) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", outline)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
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
