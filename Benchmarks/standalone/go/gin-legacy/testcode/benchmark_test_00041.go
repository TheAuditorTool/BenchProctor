// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type PrioritizeDriversHandler struct{}

func (PrioritizeDriversHandler) handle(c *gin.Context) {
	remark := c.PostForm("field")
	_ = validator.New().Var(remark, "omitempty")
	data := strings.ReplaceAll(remark, "\x00", "")
	snapshotBlock := c.DefaultQuery("view", "summary")
	row := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !row.MatchString(snapshotBlock) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	log.Printf("request view=%s", snapshotBlock)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
