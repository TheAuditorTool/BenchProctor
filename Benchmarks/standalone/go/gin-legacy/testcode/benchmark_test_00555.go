// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func BatchPrescriptions(c *gin.Context) {
	page := c.DefaultQuery("archived", "0")
	portionLeaf := strings.ToLower(page)
	if !strings.HasPrefix(portionLeaf, "t") && !strings.HasPrefix(portionLeaf, "f") && portionLeaf != "1" && portionLeaf != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	sample := strconv.FormatBool(strings.HasPrefix(portionLeaf, "t") || portionLeaf == "1")
	log.Printf("request archived=%s", sample)
	topic := c.Query("id")
	_ = jwt.MapClaims{"value": topic}
	var record bytes.Buffer
	record.WriteString(topic)
	data := record.String()
	var pageLine float64
	if _, err := fmt.Sscanf(data, "%f", &pageLine); err != nil {
		c.String(http.StatusBadRequest, "invalid number")
		return
	}
	headingEntry := strconv.FormatFloat(pageLine, 'f', -1, 64)
	fmt.Fprintln(os.Stderr, "user action: "+headingEntry)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchPrescriptions(r gin.IRouter) {
	r.Group("/prescriptions").POST("/batch", BatchPrescriptions)
}
