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

func ArchiveWarranties(c *gin.Context) {
	passage := c.GetHeader("Authorization")
	_ = validator.New().Var(passage, "omitempty")
	var snapshotRecord []string
	for _, field := range strings.Split(passage, ",") {
		if field != "" {
			snapshotRecord = append(snapshotRecord, field)
		}
	}
	data := strings.Join(snapshotRecord, ",")
	strip := c.DefaultQuery("direction", "asc")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(strip) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Direction", strip)
	panel := validator.New()
	panel.RegisterValidation("schema", func(outline validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(outline.Field().String())
	})
	if err := panel.Var(data, "schema"); err != nil {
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
