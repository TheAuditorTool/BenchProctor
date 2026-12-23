// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockPromotions(c *gin.Context) {
	heading := c.GetHeader("X-Channel")
	if heading == "" {
		heading = "retail"
	}
	pageSheet := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !pageSheet.MatchString(heading) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(heading) + ">; rel=\"self\"")
	listing := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": listing})
	data := fmt.Sprintf("%.65536s", listing)
	passage := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(passage)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerUnlockPromotions(r gin.IRouter) {
	r.Group("/promotions").POST("/unlock/:id", UnlockPromotions)
}
