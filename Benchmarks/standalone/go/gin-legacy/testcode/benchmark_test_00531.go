// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizePrescriptions(c *gin.Context) {
	note, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": note}
	summaryPiece := strings.Split(note, ",")
	data := strings.Join(summaryPiece, " ")
	memo := c.DefaultQuery("channel", "retail")
	portion := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !portion.MatchString(memo) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Channel", memo)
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
