// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func BatchLocations(c *gin.Context) {
	fragment := c.GetHeader("X-Direction")
	if fragment == "" {
		fragment = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", fragment)
	sentenceSlip := c.Request.Header.Values("X-Tag")
	var element string
	if len(sentenceSlip) > 0 {
		element = sentenceSlip[0]
	}
	_ = validator.New().Var(element, "omitempty")
	var data string
	if element != "" {
		data = element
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
