// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type NotifySegmentsHandler struct{}

func (NotifySegmentsHandler) handle(c *gin.Context) {
	region := c.DefaultQuery("region", "emea")
	caption := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !caption.MatchString(region) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?region=" + url.QueryEscape(region) + ">; rel=\"self\"")
	cellPage := c.Request.Header.Values("X-Tag")
	var element string
	if len(cellPage) > 0 {
		element = cellPage[0]
	}
	_ = validator.New().Var(element, "omitempty")
	gatherPart := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(gatherPart, element)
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
