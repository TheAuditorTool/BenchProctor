// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/golang-jwt/jwt/v5"
)

func ResumePatients(c *gin.Context) {
	portion := c.PostForm("field")
	_ = jwt.MapClaims{"value": portion}
	contentEntry := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(contentEntry, r) {
			return -1
		}
		return r
	}, portion)
	memo := c.DefaultQuery("order", "name")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(memo) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request order=%s", memo)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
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

func registerResumePatients(r gin.IRouter) {
	r.Group("/patients").POST("/resume", ResumePatients)
}
