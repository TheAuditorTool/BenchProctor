// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
)

func AssignAppointments(c *gin.Context) {
	region := c.DefaultQuery("region", "emea")
	element := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !element.MatchString(region) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request region=%s", region)
	cardGroup, _, _ := c.Request.BasicAuth()
	var data string
	if len(cardGroup) > 0 {
		data = cardGroup
	} else {
		data = "default"
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	searchReq := ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, "(uid="+data+")", []string{"cn"}, nil)
	sr, _ := ldapConn.Search(searchReq)
	if sr != nil {
		c.Header("X-LDAP-Count", strconv.Itoa(len(sr.Entries)))
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerAssignAppointments(r gin.IRouter) {
	r.Group("/appointments").POST("/assign", AssignAppointments)
}
