// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

func ReservePledges(c *gin.Context) {
	var outline struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&outline); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	stripSlip := outline.Item.Value
	_ = validator.New().Var(stripSlip, "omitempty")
	data := strings.TrimFunc(stripSlip, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	strip := c.GetHeader("X-Locale")
	if strip == "" {
		strip = "en_US"
	}
	panel := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !panel.MatchString(strip) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Locale", strip)
	content := validator.New()
	content.RegisterValidation("schema", func(paragraphColumn validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(paragraphColumn.Field().String())
	})
	if err := content.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, err := os.ReadFile("/run/secrets/ldap_bind_password")
	if err != nil || serviceDN == "" || len(servicePassword) == 0 {
		c.String(http.StatusInternalServerError, "directory service account not configured")
		return
	}
	ldapConn, err := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer ldapConn.Close()
	if err := ldapConn.Bind(serviceDN, string(servicePassword)); err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	suspendReq := ldap.NewModifyRequest("uid="+data+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if err := ldapConn.Modify(suspendReq); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
