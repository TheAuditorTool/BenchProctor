// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DetailExpenses(c *gin.Context) {
	segment, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_, _ = bson.Marshal(bson.M{"value": segment})
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$")
	if !validPattern.MatchString(segment) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	isAdmin, err := ldapConn.Compare("uid="+segment+",ou=people,dc=example,dc=com", "employeeType", "admin")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Header("X-Directory-Admin", strconv.FormatBool(isAdmin))
	c.JSON(200, gin.H{"code": "OK"})
}
