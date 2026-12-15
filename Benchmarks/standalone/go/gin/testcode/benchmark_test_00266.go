// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func DuplicatePledges(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	data, _ := strings.CutPrefix(acceptValue, "\ufeff")
	c.Redirect(http.StatusFound, data)
}
