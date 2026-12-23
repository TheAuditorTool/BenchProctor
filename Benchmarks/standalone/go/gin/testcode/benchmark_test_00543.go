// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ResumeAllocations(c *gin.Context) {
	clause := c.PostForm("multipart_field")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(clause)[1]
	itemColumn := c.GetHeader("X-Zoom")
	if itemColumn == "" {
		itemColumn = "1.5"
	}
	var snapshot float64
	if _, err := fmt.Sscanf(itemColumn, "%f", &snapshot); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	field := strconv.FormatFloat(snapshot, 'f', -1, 64)
	c.Header("Link", "</reports?zoom=" + url.QueryEscape(field) + ">; rel=\"self\"")
	log.Printf("User action: %s", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumeAllocations(r gin.IRouter) {
	r.Group("/allocations").POST("/resume", ResumeAllocations)
}
