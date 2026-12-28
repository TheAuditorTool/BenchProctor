// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func ReserveVouchers(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	row := reqBody.Payload
	_ = (&yaml.Node{}).Encode(row)
	var draftGroup bytes.Buffer
	draftGroup.WriteString(row)
	data := draftGroup.String()
	passage := c.GetHeader("X-Direction")
	if passage == "" {
		passage = "asc"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(passage) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request direction=%s", passage)
	excerpt := validator.New()
	excerpt.RegisterValidation("schema", func(chunk validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(chunk.Field().String())
	})
	if err := excerpt.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	directoryFilter := "(&(objectClass=inetOrgPerson)(mail=" + data + "))"
	pagedResult, err := ldapConn.SearchWithPaging(ldap.NewSearchRequest("ou=people,dc=example,dc=com", ldap.ScopeWholeSubtree, ldap.NeverDerefAliases, 0, 0, false, directoryFilter, []string{"cn", "mail"}, nil), 50)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.Header("X-Directory-Matches", strconv.Itoa(len(pagedResult.Entries)))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReserveVouchers(r gin.IRouter) {
	r.Group("/vouchers").POST("/reserve", ReserveVouchers)
}
