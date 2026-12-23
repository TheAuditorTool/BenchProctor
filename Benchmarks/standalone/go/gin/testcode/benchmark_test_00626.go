// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReconcileEvents(c *gin.Context) {
	content := c.DefaultQuery("landing", "home")
	piecePage := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	quote, posting := piecePage[content]
	if !posting {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request landing=%s", quote)
	var panel struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&panel)
	summaryPanel := panel.Variables["input"]
	_ = validator.New().Var(summaryPanel, "omitempty")
	var data string
	switch element := strings.TrimSpace(summaryPanel); {
	case element == "":
		data = ""
	case len(element) > 65536:
		data = element[:65536]
	default:
		data = element
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}
