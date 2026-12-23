// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type TransferPeriodsHandler struct{}

func (TransferPeriodsHandler) handle(c *gin.Context) {
	passage := c.GetHeader("X-Channel")
	if passage == "" {
		passage = "retail"
	}
	draftCard := regexp.MustCompile("^[a-zA-Z0-9 _.#~\\-]+$")
	if !draftCard.MatchString(passage) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	c.Header("Link", "</reports?channel=" + url.QueryEscape(passage) + ">; rel=\"self\"")
	subject := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": subject})
	data := fmt.Sprintf("%.65536s", subject)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
