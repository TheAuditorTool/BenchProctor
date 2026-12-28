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

func ExtendProducts(c *gin.Context) {
	view := c.DefaultQuery("view", "summary")
	noteField := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !noteField.MatchString(view) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", view)
	portionExtent := c.GetHeader("X-Forwarded-For")
	data := acceptForm(submissionForm{payload: portionExtent, size: len(portionExtent)})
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
