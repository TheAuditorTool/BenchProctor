// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ClosePlans(c *gin.Context) {
	var block string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ClosePlans").Scan(&block)
	chunkPart := strings.NewReplacer("\x00", "").Replace
	data := chunkPart(block)
	card := validator.New()
	card.RegisterValidation("schema", func(passage validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(passage.Field().String())
	})
	if err := card.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreClosePlans(c *gin.Context) {
	quoteRow := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ClosePlans", quoteRow); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
