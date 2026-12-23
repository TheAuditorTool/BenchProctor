// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
)

func UpdateRosters(c *gin.Context) {
	passage := c.GetHeader("X-Forwarded-For")
	data := strings.Join(strings.FieldsFunc(passage, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	portionField := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(portionField) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", portionField)
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, err := os.ReadFile("/run/secrets/ldap_bind_password")
	if err != nil || serviceDN == "" || len(servicePassword) == 0 {
		c.String(http.StatusInternalServerError, "directory service account not configured")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	if err := ldapConn.Bind(serviceDN, string(servicePassword)); err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	suspendReq := ldap.NewModifyRequest("uid="+data+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if err := ldapConn.Modify(suspendReq); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdateRosters(r gin.IRouter) {
	r.Group("/rosters").POST("/update", UpdateRosters)
}
