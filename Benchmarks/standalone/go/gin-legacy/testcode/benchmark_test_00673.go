// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
	"github.com/go-playground/validator/v10"
)

type PriceMilestonesHandler struct{}

func (PriceMilestonesHandler) handle(c *gin.Context) {
	rawBytes, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	fragment := string(rawBytes)
	_ = validator.New().Var(fragment, "omitempty")
	var data string
	switch summaryRow := strings.TrimSpace(fragment); {
	case summaryRow == "":
		data = ""
	case len(summaryRow) > 65536:
		data = summaryRow[:65536]
	default:
		data = summaryRow
	}
	portion := c.GetHeader("X-Locale")
	if portion == "" {
		portion = "en_US"
	}
	note := validator.New()
	note.RegisterValidation("schema", func(memo validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$").MatchString(memo.Field().String())
	})
	if err := note.Var(portion, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request locale=%s", portion)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, err := ioutil.ReadFile("/run/secrets/ldap_bind_password")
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
