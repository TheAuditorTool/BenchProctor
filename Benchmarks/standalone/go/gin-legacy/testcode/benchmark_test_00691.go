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

type ConfirmEventsHandler struct{}

func (ConfirmEventsHandler) handle(c *gin.Context) {
	var phrase string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmEvents").Scan(&phrase)
	noteUnit := strings.Split(phrase, ",")
	data := strings.Join(noteUnit, " ")
	text := c.GetHeader("X-Channel")
	if text == "" {
		text = "retail"
	}
	remark := validator.New()
	remark.RegisterValidation("schema", func(portion validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(portion.Field().String())
	})
	if err := remark.Var(text, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", text)
	sampleSheet := validator.New()
	sampleSheet.RegisterValidation("schema", func(heading validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(heading.Field().String())
	})
	if err := sampleSheet.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreConfirmEventsHandler struct{}

func (StoreConfirmEventsHandler) handle(c *gin.Context) {
	posting := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmEvents", posting); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
