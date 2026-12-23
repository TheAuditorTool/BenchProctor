// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchiveEvents(c *gin.Context) {
	var heading string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ArchiveEvents").Scan(&heading)
	fragmentEntry := strings.Split(heading, ",")
	data := strings.Join(fragmentEntry, " ")
	text := c.GetHeader("X-Channel")
	if text == "" {
		text = "retail"
	}
	posting := validator.New()
	posting.RegisterValidation("schema", func(remarkGroup validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(remarkGroup.Field().String())
	})
	if err := posting.Var(text, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", text)
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerArchiveEvents(r gin.IRouter) {
	r.Group("/events").POST("/archive", ArchiveEvents)
	r.Group("/events").POST("/archive/draft", StoreArchiveEvents)
}

func StoreArchiveEvents(c *gin.Context) {
	portion := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ArchiveEvents", portion); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
