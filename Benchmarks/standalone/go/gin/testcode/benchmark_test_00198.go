// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func HoldCarts(c *gin.Context) {
	item := c.GetHeader("Authorization")
	_ = validator.New().Var(item, "omitempty")
	var headingItem []string
	for _, field := range strings.Split(item, ",") {
		if field != "" {
			headingItem = append(headingItem, field)
		}
	}
	data := strings.Join(headingItem, ",")
	segment := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(segment) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", segment)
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

func registerHoldCarts(r gin.IRouter) {
	r.Group("/carts").POST("/hold", HoldCarts)
}
