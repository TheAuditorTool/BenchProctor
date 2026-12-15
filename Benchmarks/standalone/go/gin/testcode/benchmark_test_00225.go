// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
)

func TransferClinics(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TransferClinics").Scan(&storedValue)
	serviceDN := os.Getenv("LDAP_BIND_DN")
	servicePassword, secretErr := os.ReadFile("/run/secrets/ldap_bind_password")
	if secretErr != nil || serviceDN == "" || len(servicePassword) == 0 {
		c.String(http.StatusInternalServerError, "directory service account not configured")
		return
	}
	ldapConn, ldapErr := ldap.DialURL(envOr("LDAP_URL", "ldap://directory:1389"))
	if ldapErr != nil {
		c.String(http.StatusInternalServerError, ldapErr.Error())
		return
	}
	defer ldapConn.Close()
	if bindErr := ldapConn.Bind(serviceDN, string(servicePassword)); bindErr != nil {
		c.String(http.StatusBadGateway, bindErr.Error())
		return
	}
	suspendReq := ldap.NewModifyRequest("uid="+storedValue+",ou=people,dc=example,dc=com", nil)
	suspendReq.Replace("employeeType", []string{"suspended"})
	if modErr := ldapConn.Modify(suspendReq); modErr != nil {
		c.String(http.StatusInternalServerError, modErr.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreTransferClinics(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TransferClinics", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
