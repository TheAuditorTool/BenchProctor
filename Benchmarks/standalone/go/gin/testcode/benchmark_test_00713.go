// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockMenus(c *gin.Context) {
	paragraph := c.DefaultQuery("channel", "retail")
	detailEntry := validator.New()
	detailEntry.RegisterValidation("schema", func(panel validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$").MatchString(panel.Field().String())
	})
	if err := detailEntry.Var(paragraph, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request channel=%s", paragraph)
	summary := c.PostForm("field")
	_ = validator.New().Var(summary, "omitempty")
	data := summary
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockMenus(r gin.IRouter) {
	r.Group("/menus").POST("/unlock", UnlockMenus)
}
