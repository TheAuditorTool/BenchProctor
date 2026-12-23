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

func SummarizeProposals(c *gin.Context) {
	caption := c.GetHeader("X-Direction")
	if caption == "" {
		caption = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(caption) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", caption)
	cardPage := c.Request.Header.Values("X-Tag")
	var listing string
	if len(cardPage) > 0 {
		listing = cardPage[0]
	}
	_ = validator.New().Var(listing, "omitempty")
	var data string
	if listing != "" {
		data = listing
	}
	chunk := validator.New()
	chunk.RegisterValidation("schema", func(entry validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(entry.Field().String())
	})
	if err := chunk.Var(data, "schema"); err != nil {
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
