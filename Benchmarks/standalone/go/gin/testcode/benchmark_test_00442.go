// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func RescheduleListings(c *gin.Context) {
	view := c.GetHeader("X-View")
	if view == "" {
		view = "summary"
	}
	row := validator.New()
	row.RegisterValidation("schema", func(sectionLot validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(sectionLot.Field().String())
	})
	if err := row.Var(view, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", view)
	var excerpt struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&excerpt)
	part := excerpt.Variables["input"]
	data := strings.ReplaceAll(part, "\x00", "")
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
