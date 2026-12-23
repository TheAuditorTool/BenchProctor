// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
	"gopkg.in/yaml.v3"
)

func RateDeposits(c *gin.Context) {
	segment := c.GetHeader("X-View")
	if segment == "" {
		segment = "summary"
	}
	topicSlip := validator.New()
	topicSlip.RegisterValidation("schema", func(strip validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(strip.Field().String())
	})
	if err := topicSlip.Var(segment, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", segment)
	var content struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&content); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	passage := content.Payload
	_ = (&yaml.Node{}).Encode(passage)
	data, err := strconv.Unquote(passage)
	if err != nil {
		data = passage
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

func registerRateDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/rate", RateDeposits)
}
