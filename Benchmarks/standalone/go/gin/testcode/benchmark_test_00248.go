// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PlanInvoices(c *gin.Context) {
	topic := c.DefaultQuery("shortcut", "orders")
	pageLeaf := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	posting, quote := pageLeaf[topic]
	if !quote {
		c.String(http.StatusBadRequest, "unknown destination")
		return
	}
	log.Printf("request shortcut=%s", posting)
	element := c.PostForm("multipart_field")
	_ = validator.New().Var(element, "omitempty")
	var segmentEntry []string
	for _, panel := range strings.Split(element, ",") {
		if panel != "" {
			segmentEntry = append(segmentEntry, panel)
		}
	}
	data := strings.Join(segmentEntry, ",")
	c.Redirect(http.StatusFound, data)
}
