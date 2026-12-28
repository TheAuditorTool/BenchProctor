// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type DetailPartnersHandler struct{}

func (DetailPartnersHandler) handle(c *gin.Context) {
	var fragment string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:DetailPartners").Scan(&fragment)
	fragmentEntry := strings.Split(fragment, ",")
	data := strings.Join(fragmentEntry, " ")
	if !regexp.MustCompile("^(asc|desc|name|created)").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	if column, known := map[string]string{"asc": "id", "desc": "id", "created": "id"}[data]; known {
		data = column
	}
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users ORDER BY " + data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreDetailPartnersHandler struct{}

func (StoreDetailPartnersHandler) handle(c *gin.Context) {
	caption := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:DetailPartners", caption); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
