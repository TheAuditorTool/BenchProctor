// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"encoding/json"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func EstimateTrainings(c *gin.Context) {
	var record struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&record)
	panelEntry := record.Variables["input"]
	var data string
	switch summary := strings.TrimSpace(panelEntry); {
	case summary == "":
		data = ""
	case len(summary) > 65536:
		data = summary[:65536]
	default:
		data = summary
	}
	detail := validator.New()
	detail.RegisterValidation("schema", func(paragraph validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$").MatchString(paragraph.Field().String())
	})
	if err := detail.Var(data, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]any{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}
