// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/md5"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeUnits(c *gin.Context) {
	phrase := c.GetHeader("Referer")
	_, _ = bson.Marshal(bson.M{"value": phrase})
	var remarkBatch strings.Builder
	fmt.Fprintf(&remarkBatch, "%s", phrase)
	data := remarkBatch.String()
	summary := md5.Sum([]byte(data))
	hashStr := fmt.Sprintf("%x", summary)
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
