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

type RestoreWarehousesHandler struct{}

func (RestoreWarehousesHandler) handle(c *gin.Context) {
	view := c.DefaultQuery("view", "summary")
	outline := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !outline.MatchString(view) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", view)
	blockLine := c.GetHeader("X-Forwarded-For")
	data := acceptForm(submissionForm{payload: blockLine, size: len(blockLine)})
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
