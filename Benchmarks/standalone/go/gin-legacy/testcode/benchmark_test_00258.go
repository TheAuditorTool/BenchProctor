// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-ldap/ldap/v3"
)

func PauseSeasons(c *gin.Context) {
	portion := c.GetHeader("X-Theme")
	if portion == "" {
		portion = "classic"
	}
	detailLot := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !detailLot.MatchString(portion) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("X-Theme", portion)
	var note string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PauseSeasons").Scan(&note)
	data := note
	if len(data) > 1048576 {
		data = data[:1048576]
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

func StorePauseSeasons(c *gin.Context) {
	cell := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PauseSeasons", cell); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
