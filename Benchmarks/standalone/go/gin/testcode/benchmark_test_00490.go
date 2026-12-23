// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewTrainings(c *gin.Context) {
	snapshot := c.GetHeader("X-Locale")
	if snapshot == "" {
		snapshot = "en_US"
	}
	portionSheet := validator.New()
	portionSheet.RegisterValidation("schema", func(summary validator.FieldLevel) bool {
		return regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$").MatchString(summary.Field().String())
	})
	if err := portionSheet.Var(snapshot, "schema"); err != nil {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?locale=" + url.QueryEscape(snapshot) + ">; rel=\"self\"")
	var detail struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&detail)
	part := detail.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": part})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(part)[1]
	fragmentPage := strings.ToLower(data)
	if !strings.HasPrefix(fragmentPage, "t") && !strings.HasPrefix(fragmentPage, "f") && fragmentPage != "1" && fragmentPage != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	passage := strconv.FormatBool(strings.HasPrefix(fragmentPage, "t") || fragmentPage == "1")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", passage))
	c.JSON(200, gin.H{"code": "OK"})
}
